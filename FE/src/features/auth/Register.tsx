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

interface RegisterProps {
  onNavigateToLogin: () => void;
}

type GenderType = 'MALE' | 'FEMALE' | 'OTHER';

export default function Register({ onNavigateToLogin }: RegisterProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    gender: 'MALE' as GenderType,
    height: '',
    weight: '',
    dateOfBirth: '',
    role: 'USER', // 'USER' | 'ADMIN'
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const handleGenderSelect = (gender: GenderType) => {
    setFormData((prev) => ({ ...prev, gender }));
  };

  const validateStep1 = () => {
    if (!formData.email || !formData.password) {
      setError('Vui lòng nhập email và mật khẩu (các trường * bắt buộc).');
      return false;
    }
    setError('');
    return true;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handlePrevStep = () => {
    setError('');
    setStep(1);
  };

  const handleRegister = async () => {
    if (!formData.email || !formData.password) {
      setError('Vui lòng điền đầy đủ email và mật khẩu.');
      setStep(1);
      return;
    }

    setError('');
    setLoading(true);

    try {
      const payload = {
        ...formData,
        height: formData.height ? Number(formData.height) : null,
        weight: formData.weight ? Number(formData.weight) : null,
        dateOfBirth: formData.dateOfBirth || null,
      };

      // axiosClient interceptor returns response.data = { success, message, data, timestamp }
      const res: any = await axiosClient.post('/auth/register', payload);
      if (res?.success && res?.data) {
        const { token, email: resEmail, fullName, role } = res.data;
        await login(token, role, { email: resEmail, fullName });
      } else {
        setError(res?.message || 'Đăng ký thất bại. Vui lòng kiểm tra lại.');
      }
    } catch (err: any) {
      // err is error.response.data = { success: false, message: "..." }
      const serverMsg = err?.message || err?.data?.message;
      setError(serverMsg || 'Đăng ký tài khoản thất bại. Vui lòng thử lại.');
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
              <Text style={styles.subtitle}>
                {step === 1 ? 'Đăng ký tài khoản mới (Bước 1/2)' : 'Nhập chỉ số sức khoẻ (Bước 2/2)'}
              </Text>
            </View>

            {error ? (
              <View style={styles.errorCard}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {step === 1 ? (
              // STEP 1: ACCOUNT INFO
              <View style={styles.form}>
                <View style={styles.row}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={COMMON_STYLES.label}>Email *</Text>
                    <TextInput
                      style={COMMON_STYLES.input}
                      placeholder="example@health.com"
                      placeholderTextColor="#6B7280"
                      value={formData.email}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, email: text }))}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>

                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={COMMON_STYLES.label}>Mật khẩu *</Text>
                    <TextInput
                      style={COMMON_STYLES.input}
                      placeholder="••••••••"
                      placeholderTextColor="#6B7280"
                      value={formData.password}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, password: text }))}
                      secureTextEntry
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={COMMON_STYLES.label}>Họ và tên</Text>
                  <TextInput
                    style={COMMON_STYLES.input}
                    placeholder="Nguyễn Văn A"
                    placeholderTextColor="#6B7280"
                    value={formData.fullName}
                    onChangeText={(text) => setFormData((prev) => ({ ...prev, fullName: text }))}
                  />
                </View>

                <View style={styles.row}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={COMMON_STYLES.label}>Giới tính</Text>
                    <View style={styles.genderContainer}>
                      {(['MALE', 'FEMALE', 'OTHER'] as GenderType[]).map((g) => (
                        <TouchableOpacity
                          key={g}
                          style={[
                            styles.genderButton,
                            formData.gender === g && styles.genderButtonActive,
                          ]}
                          onPress={() => handleGenderSelect(g)}
                        >
                          <Text
                            style={[
                              styles.genderButtonText,
                              formData.gender === g && styles.genderButtonTextActive,
                            ]}
                          >
                            {g === 'MALE' ? 'Nam' : g === 'FEMALE' ? 'Nữ' : 'Khác'}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={COMMON_STYLES.label}>Ngày sinh</Text>
                    <TextInput
                      style={COMMON_STYLES.input}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor="#6B7280"
                      value={formData.dateOfBirth}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, dateOfBirth: text }))}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={[COMMON_STYLES.button, { backgroundColor: COLORS.primary, marginTop: 10 }]}
                  onPress={handleNextStep}
                >
                  <Text style={COMMON_STYLES.buttonText}>Tiếp Tục</Text>
                </TouchableOpacity>
              </View>
            ) : (
              // STEP 2: METRICS & ROLE SELECT
              <View style={styles.form}>
                <View style={styles.row}>
                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={COMMON_STYLES.label}>Chiều cao (cm)</Text>
                    <TextInput
                      style={COMMON_STYLES.input}
                      placeholder="170"
                      placeholderTextColor="#6B7280"
                      value={formData.height}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, height: text }))}
                      keyboardType="numeric"
                    />
                  </View>

                  <View style={[styles.inputGroup, { flex: 1 }]}>
                    <Text style={COMMON_STYLES.label}>Cân nặng (kg)</Text>
                    <TextInput
                      style={COMMON_STYLES.input}
                      placeholder="60"
                      placeholderTextColor="#6B7280"
                      value={formData.weight}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, weight: text }))}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={COMMON_STYLES.label}>Vai trò trong hệ thống *</Text>
                  <View style={styles.roleContainer}>
                    {(['USER', 'ADMIN'] as const).map((r) => (
                      <TouchableOpacity
                        key={r}
                        style={[
                          styles.roleButton,
                          formData.role === r && styles.roleButtonActive,
                        ]}
                        onPress={() => setFormData((prev) => ({ ...prev, role: r }))}
                      >
                        <Text
                          style={[
                            styles.roleButtonText,
                            formData.role === r && styles.roleButtonTextActive,
                          ]}
                        >
                          {r === 'USER' ? 'Người dùng (USER)' : 'Quản trị viên (ADMIN)'}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.row}>
                  <TouchableOpacity
                    style={[
                      COMMON_STYLES.button,
                      { backgroundColor: COLORS.cardBg, borderColor: COLORS.cardBorder, borderWidth: 1, flex: 1 },
                    ]}
                    onPress={handlePrevStep}
                  >
                    <Text style={[COMMON_STYLES.buttonText, { color: '#FFF' }]}>Quay lại</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      COMMON_STYLES.button,
                      { backgroundColor: COLORS.primary, flex: 1 },
                      loading && { opacity: 0.7 },
                    ]}
                    onPress={handleRegister}
                    disabled={loading}
                  >
                    {loading ? (
                      <ActivityIndicator color="#FFF" />
                    ) : (
                      <Text style={COMMON_STYLES.buttonText}>Đăng Ký</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <TouchableOpacity style={styles.footerLink} onPress={onNavigateToLogin}>
              <Text style={styles.footerText}>
                Đã có tài khoản? <Text style={styles.linkText}>Đăng nhập ngay</Text>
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
    paddingVertical: 40,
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
    textAlign: 'center',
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
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    // default
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 6,
    height: 45,
  },
  genderButton: {
    flex: 1,
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  genderButtonText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  genderButtonTextActive: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 12,
    height: 45,
  },
  roleButton: {
    flex: 1,
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  roleButtonText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  roleButtonTextActive: {
    color: '#FFF',
    fontWeight: 'bold',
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
