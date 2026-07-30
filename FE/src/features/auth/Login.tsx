import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axiosClient from '../../shared/api/axiosClient';
import { useAuthStore } from '../../shared/store/useAuthStore';
import { COLORS, COMMON_STYLES } from '../../shared/theme';
 
interface LoginProps {
  onNavigateToRegister: () => void;
}
 
export default function Login({ onNavigateToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
 
  const handleLogin = async () => {
    if (!email || !password) {
      setError('Vui lòng điền đầy đủ email và mật khẩu.');
      return;
    }
 
    setError('');
    setLoading(true);
    try {
      // axiosClient interceptor returns response.data = { success, message, data, timestamp }
      const res: any = await axiosClient.post('/auth/login', { email, password });
      if (res?.success && res?.data) {
        const { token, email: resEmail, fullName, role } = res.data;
        await login(token, role, { email: resEmail, fullName });
      } else {
        setError(res?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
      }
    } catch (err: any) {
      // err is error.response.data = { success: false, message: "..." }
      const serverMsg = err?.message || err?.data?.message;
      setError(serverMsg || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={COMMON_STYLES.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <View style={COMMON_STYLES.glassCard}>
            <View style={styles.header}>
              <View style={styles.logoCircle}>
                <View style={styles.logoDot} />
              </View>
              <Text style={styles.title}>HealthTracker</Text>
              <Text style={styles.subtitle}>Đăng nhập tài khoản của bạn</Text>
            </View>

            {error ? (
              <View style={styles.errorCard}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={COMMON_STYLES.label}>Email</Text>
                <TextInput
                  style={COMMON_STYLES.input}
                  placeholder="example@health.com"
                  placeholderTextColor="#6B7280"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={COMMON_STYLES.label}>Mật khẩu</Text>
                <TextInput
                  style={COMMON_STYLES.input}
                  placeholder="••••••••"
                  placeholderTextColor="#6B7280"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <TouchableOpacity
                style={[COMMON_STYLES.button, { backgroundColor: COLORS.primary }, loading && { opacity: 0.7 }]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={COMMON_STYLES.buttonText}>Đăng Nhập</Text>
                )}
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.footerLink} onPress={onNavigateToRegister}>
              <Text style={styles.footerText}>
                Chưa có tài khoản? <Text style={styles.linkText}>Đăng ký ngay</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  logoDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  errorCard: {
    backgroundColor: COLORS.roseBg,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  errorText: {
    color: COLORS.rose,
    fontSize: 14,
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    width: '100%',
  },
  footerLink: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
