import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar as RNStatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Login from './src/features/auth/Login';
import Register from './src/features/auth/Register';
import Dashboard from './src/features/dashboard/Dashboard';
import AdminDashboard from './src/features/admin/AdminDashboard';
import { useAuthStore } from './src/shared/store/useAuthStore';
import axiosClient, { setOnUnauthorized } from './src/shared/api/axiosClient';
import { COLORS, COMMON_STYLES } from './src/shared/theme';

type ScreenType = 'LOGIN' | 'REGISTER';

export default function App() {
  const { token, role, user, isInitialized, initialize, logout } = useAuthStore();
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('LOGIN');
  const [apiConnected, setApiConnected] = useState(false);

  // Check auth session on startup
  useEffect(() => {
    initialize();

    // Fallback timeout to prevent infinite loading screen
    const fallback = setTimeout(() => {
      useAuthStore.setState({ isInitialized: true });
    }, 3000);

    return () => clearTimeout(fallback);
  }, [initialize]);

  // Check backend connection health
  useEffect(() => {
    const checkHealth = () => {
      if (!token) {
        setApiConnected(false);
        return;
      }
      axiosClient.get('/health')
        .then((res: any) => {
          if (res && res.status === 'UP') {
            setApiConnected(true);
          } else {
            setApiConnected(false);
          }
        })
        .catch((err: any) => {
          console.error('Health check failed:', err);
          setApiConnected(false);
        });
    };

    checkHealth();
    // Poll health status every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, [token]); // Re-check when session changes

  // Handle unauthorized events (401 errors from server)
  useEffect(() => {
    setOnUnauthorized(() => {
      // Store state auto-logs out, App will reactively update
    });
  }, []);

  if (!isInitialized) {
    return (
      <View style={[COMMON_STYLES.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Đang tải cấu hình...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <RNStatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <StatusBar style="light" />

        {/* Header bar cho Dashboard (chỉ hiển thị cho người dùng USER thường ở Home) */}
        {token && role === 'USER' && (
          <View style={styles.header}>
            <View style={styles.brandContainer}>
              <View style={styles.brandDot} />
              <Text style={styles.brandText}>HealthTracker</Text>
            </View>

            <View style={styles.rightHeader}>
              <View style={styles.connectionContainer}>
                <View style={[styles.statusDot, { backgroundColor: apiConnected ? COLORS.emerald : COLORS.rose }]} />
                <Text style={styles.connectionText}>
                  {apiConnected ? 'API Connected' : 'Offline Mode'}
                </Text>
              </View>

              {user && (
                <View style={styles.userContainer}>
                  <Text style={styles.welcomeText} numberOfLines={1}>
                    {user.fullName || user.email.split('@')[0]}
                  </Text>
                  <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                    <Text style={styles.logoutBtnText}>Đăng Xuất</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Screen Render */}
        <View style={styles.contentContainer}>
          {!token ? (
            currentScreen === 'LOGIN' ? (
              <Login onNavigateToRegister={() => setCurrentScreen('REGISTER')} />
            ) : (
              <Register onNavigateToLogin={() => setCurrentScreen('LOGIN')} />
            )
          ) : role === 'ADMIN' ? (
            <AdminDashboard />
          ) : (
            <Dashboard />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  header: {
    height: 60,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: COLORS.bg,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  brandText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  connectionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  connectionText: {
    color: COLORS.textSecondary,
    fontSize: 10,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  welcomeText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    maxWidth: 80,
  },
  logoutBtn: {
    backgroundColor: COLORS.cardBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  logoutBtnText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
  },
});
