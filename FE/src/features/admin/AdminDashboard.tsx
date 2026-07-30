import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../shared/store/useAuthStore';
import { COLORS, COMMON_STYLES } from '../../shared/theme';

export default function AdminDashboard() {
  const { user, logout } = useAuthStore();

  return (
    <SafeAreaView style={COMMON_STYLES.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Banner */}
        <View style={[COMMON_STYLES.glassCard, styles.bannerCard]}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>ADMIN ROUTE</Text>
          </View>
          <Text style={styles.welcomeText}>Xin chào, {user?.fullName || 'Admin'}</Text>
          <Text style={styles.subWelcomeText}>
            Hệ thống Quản Trị Trung Tâm - HealthTracker Portal
          </Text>
        </View>

        {/* Dashboard Cards Grid */}
        <Text style={styles.sectionTitle}>Thông số hệ thống</Text>
        <View style={styles.grid}>
          <View style={[COMMON_STYLES.glassCard, styles.gridCard, { borderLeftColor: COLORS.primary, borderLeftWidth: 3 }]}>
            <Text style={styles.cardVal}>1,248</Text>
            <Text style={styles.cardLabel}>Tổng thành viên</Text>
          </View>
          <View style={[COMMON_STYLES.glassCard, styles.gridCard, { borderLeftColor: COLORS.emerald, borderLeftWidth: 3 }]}>
            <Text style={styles.cardVal}>99.9%</Text>
            <Text style={styles.cardLabel}>Uptime API</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <View style={[COMMON_STYLES.glassCard, styles.gridCard, { borderLeftColor: COLORS.cyan, borderLeftWidth: 3 }]}>
            <Text style={styles.cardVal}>14,203</Text>
            <Text style={styles.cardLabel}>Log hoạt động</Text>
          </View>
          <View style={[COMMON_STYLES.glassCard, styles.gridCard, { borderLeftColor: COLORS.rose, borderLeftWidth: 3 }]}>
            <Text style={styles.cardVal}>0</Text>
            <Text style={styles.cardLabel}>Lỗi hệ thống</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[COMMON_STYLES.button, { backgroundColor: COLORS.rose, marginTop: 20 }]}
            onPress={logout}
          >
            <Text style={COMMON_STYLES.buttonText}>Đăng Xuất Admin</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    gap: 20,
  },
  bannerCard: {
    paddingVertical: 25,
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  badge: {
    backgroundColor: COLORS.roseBg,
    borderColor: COLORS.rose,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    color: COLORS.rose,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  welcomeText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  subWelcomeText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 4,
    marginTop: 10,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
  },
  gridCard: {
    flex: 1,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cardVal: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  actionsContainer: {
    width: '100%',
  },
});
