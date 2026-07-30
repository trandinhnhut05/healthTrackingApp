import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Scale, Heart, Droplet, Activity as ActivityIcon, Plus } from 'lucide-react-native';
import CustomChart from '../../shared/components/CustomChart';
import { COLORS, COMMON_STYLES } from '../../shared/theme';

interface ChartDataItem {
  name: string;
  weight: number;
  heartRate: number;
  water: number;
}

interface LogItem {
  id: number;
  category: string;
  details: string;
  time: string;
}

export default function Dashboard() {
  const chartData: ChartDataItem[] = [
    { name: 'T2', weight: 62.5, heartRate: 72, water: 1200 },
    { name: 'T3', weight: 62.4, heartRate: 74, water: 1500 },
    { name: 'T4', weight: 62.1, heartRate: 70, water: 1800 },
    { name: 'T5', weight: 62.2, heartRate: 75, water: 1600 },
    { name: 'T6', weight: 62.0, heartRate: 71, water: 2000 },
    { name: 'T7', weight: 61.8, heartRate: 73, water: 2200 },
    { name: 'CN', weight: 61.9, heartRate: 69, water: 1700 },
  ];

  const [metrics, setMetrics] = useState({
    weight: 61.9,
    systolic: 120,
    diastolic: 80,
    heartRate: 69,
    water: 1700,
    activityMinutes: 45,
    calories: 320,
  });

  const [logs, setLogs] = useState<LogItem[]>([
    { id: 1, category: 'Chỉ số', details: 'Cân nặng: 61.9kg, Huyết áp: 120/80, Nhịp tim: 69bpm', time: '08:00 sáng' },
    { id: 2, category: 'Nước uống', details: 'Uống 500ml nước lọc', time: '10:30 sáng' },
    { id: 3, category: 'Hoạt động', details: 'Gym: 45 phút, Tiêu hao 320 calo', time: '05:30 chiều' },
  ]);

  const [metricForm, setMetricForm] = useState({ weight: '', systolic: '', diastolic: '', heartRate: '' });
  const [activityForm, setActivityForm] = useState({ type: 'Chạy bộ', duration: '', calories: '' });
  const [waterForm, setWaterForm] = useState({ amount: '' });

  const handleMetricSubmit = () => {
    if (!metricForm.weight && !metricForm.systolic && !metricForm.diastolic && !metricForm.heartRate) return;
    
    setMetrics((prev) => ({
      ...prev,
      weight: metricForm.weight ? Number(metricForm.weight) : prev.weight,
      systolic: metricForm.systolic ? Number(metricForm.systolic) : prev.systolic,
      diastolic: metricForm.diastolic ? Number(metricForm.diastolic) : prev.diastolic,
      heartRate: metricForm.heartRate ? Number(metricForm.heartRate) : prev.heartRate,
    }));

    const details = [
      metricForm.weight && `Cân nặng: ${metricForm.weight}kg`,
      (metricForm.systolic || metricForm.diastolic) && `Huyết áp: ${metricForm.systolic || 120}/${metricForm.diastolic || 80}`,
      metricForm.heartRate && `Nhịp tim: ${metricForm.heartRate}bpm`,
    ].filter(Boolean).join(', ');

    setLogs((prev) => [
      {
        id: Date.now(),
        category: 'Chỉ số',
        details: details || 'Cập nhật chỉ số cơ thể',
        time: 'Vừa xong',
      },
      ...prev,
    ]);
    setMetricForm({ weight: '', systolic: '', diastolic: '', heartRate: '' });
  };

  const handleActivitySubmit = () => {
    if (!activityForm.duration || !activityForm.calories) return;

    setMetrics((prev) => ({
      ...prev,
      activityMinutes: prev.activityMinutes + Number(activityForm.duration),
      calories: prev.calories + Number(activityForm.calories),
    }));

    setLogs((prev) => [
      {
        id: Date.now(),
        category: 'Hoạt động',
        details: `${activityForm.type}: ${activityForm.duration} phút, Tiêu hao ${activityForm.calories} calo`,
        time: 'Vừa xong',
      },
      ...prev,
    ]);
    setActivityForm({ type: 'Chạy bộ', duration: '', calories: '' });
  };

  const handleWaterSubmit = () => {
    if (!waterForm.amount) return;
    const amountVal = Number(waterForm.amount);
    setMetrics((prev) => ({ ...prev, water: prev.water + amountVal }));
    setLogs((prev) => [
      {
        id: Date.now(),
        category: 'Nước uống',
        details: `Uống ${amountVal}ml nước`,
        time: 'Vừa xong',
      },
      ...prev,
    ]);
    setWaterForm({ amount: '' });
  };

  const addQuickWater = (ml: number) => {
    setMetrics((prev) => ({ ...prev, water: prev.water + ml }));
    setLogs((prev) => [
      { id: Date.now(), category: 'Nước uống', details: `Uống nhanh ${ml}ml nước`, time: 'Vừa xong' },
      ...prev,
    ]);
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        {/* Grid các chỉ số */}
        <View style={styles.metricsGrid}>
          {/* Card Cân nặng */}
          <View style={COMMON_STYLES.glassCard}>
            <View style={styles.metricCardHeader}>
              <Text style={styles.metricLabel}>Cân nặng</Text>
              <View style={[styles.iconWrapper, { backgroundColor: COLORS.indigoBg }]}>
                <Scale size={20} color={COLORS.primary} />
              </View>
            </View>
            <Text style={styles.metricValue}>{metrics.weight} kg</Text>
            <Text style={[styles.metricSub, { color: COLORS.primary }]}>Cơ thể ổn định</Text>
          </View>

          {/* Card Huyết áp / Nhịp tim */}
          <View style={COMMON_STYLES.glassCard}>
            <View style={styles.metricCardHeader}>
              <Text style={styles.metricLabel}>Huyết áp</Text>
              <View style={[styles.iconWrapper, { backgroundColor: COLORS.roseBg }]}>
                <Heart size={20} color={COLORS.rose} />
              </View>
            </View>
            <Text style={styles.metricValue}>{metrics.systolic}/{metrics.diastolic}</Text>
            <Text style={[styles.metricSub, { color: COLORS.rose }]}>❤ {metrics.heartRate} bpm</Text>
          </View>

          {/* Card Nước uống */}
          <View style={COMMON_STYLES.glassCard}>
            <View style={styles.metricCardHeader}>
              <Text style={styles.metricLabel}>Nước uống</Text>
              <View style={[styles.iconWrapper, { backgroundColor: COLORS.cyanBg }]}>
                <Droplet size={20} color={COLORS.cyan} />
              </View>
            </View>
            <Text style={styles.metricValue}>{metrics.water} ml</Text>
            <Text style={[styles.metricSub, { color: COLORS.cyan }]}>Mục tiêu: 2000 ml</Text>
          </View>

          {/* Card Luyện tập */}
          <View style={COMMON_STYLES.glassCard}>
            <View style={styles.metricCardHeader}>
              <Text style={styles.metricLabel}>Luyện tập</Text>
              <View style={[styles.iconWrapper, { backgroundColor: COLORS.emeraldBg }]}>
                <ActivityIcon size={20} color={COLORS.emerald} />
              </View>
            </View>
            <Text style={styles.metricValue}>{metrics.activityMinutes} phút</Text>
            <Text style={[styles.metricSub, { color: COLORS.emerald }]}>🔥 {metrics.calories} kcal</Text>
          </View>
        </View>

        {/* Biểu đồ */}
        <View style={[COMMON_STYLES.glassCard, styles.section]}>
          <Text style={styles.sectionTitle}>Biểu đồ chỉ số trong tuần</Text>
          <CustomChart data={chartData} />
        </View>

        {/* Ghi nhận nhanh nước uống */}
        <View style={[COMMON_STYLES.glassCard, styles.section]}>
          <Text style={styles.sectionTitle}>Ghi nhận nhanh nước uống</Text>
          <Text style={styles.sectionDescription}>Uống đủ nước giúp thanh lọc cơ thể và duy trì năng lượng suốt ngày.</Text>
          <View style={styles.quickWaterRow}>
            <TouchableOpacity style={styles.quickWaterBtn} onPress={() => addQuickWater(250)}>
              <Plus size={16} color="#FFF" />
              <Text style={styles.quickWaterText}>250ml</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickWaterBtn} onPress={() => addQuickWater(500)}>
              <Plus size={16} color="#FFF" />
              <Text style={styles.quickWaterText}>500ml</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.manualWaterContainer}>
            <TextInput
              style={[COMMON_STYLES.input, { flex: 1 }]}
              placeholder="Nhập thủ công (ml)"
              placeholderTextColor="#6B7280"
              keyboardType="numeric"
              value={waterForm.amount}
              onChangeText={(text) => setWaterForm({ amount: text })}
            />
            <TouchableOpacity style={[COMMON_STYLES.button, styles.waterSaveBtn]} onPress={handleWaterSubmit}>
              <Text style={styles.saveBtnText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Ghi nhận chỉ số sinh học */}
        <View style={[COMMON_STYLES.glassCard, styles.section]}>
          <Text style={styles.sectionTitle}>Ghi nhận chỉ số sinh học</Text>
          <View style={styles.formRow}>
            <View style={styles.formCol}>
              <Text style={COMMON_STYLES.label}>Cân nặng (kg)</Text>
              <TextInput
                style={COMMON_STYLES.input}
                placeholder="62.5"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                value={metricForm.weight}
                onChangeText={(text) => setMetricForm((prev) => ({ ...prev, weight: text }))}
              />
            </View>
            <View style={styles.formCol}>
              <Text style={COMMON_STYLES.label}>Nhịp tim (bpm)</Text>
              <TextInput
                style={COMMON_STYLES.input}
                placeholder="72"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                value={metricForm.heartRate}
                onChangeText={(text) => setMetricForm((prev) => ({ ...prev, heartRate: text }))}
              />
            </View>
          </View>

          <View style={styles.formRow}>
            <View style={styles.formCol}>
              <Text style={COMMON_STYLES.label}>Huyết áp tâm thu</Text>
              <TextInput
                style={COMMON_STYLES.input}
                placeholder="120"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                value={metricForm.systolic}
                onChangeText={(text) => setMetricForm((prev) => ({ ...prev, systolic: text }))}
              />
            </View>
            <View style={styles.formCol}>
              <Text style={COMMON_STYLES.label}>Huyết áp tâm trương</Text>
              <TextInput
                style={COMMON_STYLES.input}
                placeholder="80"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                value={metricForm.diastolic}
                onChangeText={(text) => setMetricForm((prev) => ({ ...prev, diastolic: text }))}
              />
            </View>
          </View>

          <TouchableOpacity style={[COMMON_STYLES.button, { backgroundColor: COLORS.primary }]} onPress={handleMetricSubmit}>
            <Text style={COMMON_STYLES.buttonText}>Lưu chỉ số cơ thể</Text>
          </TouchableOpacity>
        </View>

        {/* Ghi nhận hoạt động luyện tập */}
        <View style={[COMMON_STYLES.glassCard, styles.section]}>
          <Text style={styles.sectionTitle}>Hoạt động luyện tập</Text>
          
          <View style={styles.formRow}>
            <View style={[styles.formCol, { flex: 2 }]}>
              <Text style={COMMON_STYLES.label}>Loại hoạt động</Text>
              <View style={styles.activitySelectionContainer}>
                {['🏃 Chạy bộ', '💪 Gym', '🚴 Đạp xe', '🧘 Yoga'].map((act) => (
                  <TouchableOpacity
                    key={act}
                    style={[
                      styles.actBtn,
                      activityForm.type === act.substring(2) && styles.actBtnActive,
                    ]}
                    onPress={() => setActivityForm((prev) => ({ ...prev, type: act.substring(2) }))}
                  >
                    <Text style={styles.actText}>{act}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.formRow}>
            <View style={styles.formCol}>
              <Text style={COMMON_STYLES.label}>Thời gian (phút)</Text>
              <TextInput
                style={COMMON_STYLES.input}
                placeholder="30"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                value={activityForm.duration}
                onChangeText={(text) => setActivityForm((prev) => ({ ...prev, duration: text }))}
              />
            </View>
            <View style={styles.formCol}>
              <Text style={COMMON_STYLES.label}>Calo (kcal)</Text>
              <TextInput
                style={COMMON_STYLES.input}
                placeholder="200"
                placeholderTextColor="#6B7280"
                keyboardType="numeric"
                value={activityForm.calories}
                onChangeText={(text) => setActivityForm((prev) => ({ ...prev, calories: text }))}
              />
            </View>
          </View>

          <TouchableOpacity style={[COMMON_STYLES.button, { backgroundColor: COLORS.emerald }]} onPress={handleActivitySubmit}>
            <Text style={COMMON_STYLES.buttonText}>Lưu hoạt động</Text>
          </TouchableOpacity>
        </View>

        {/* Hoạt động trong ngày */}
        <View style={[COMMON_STYLES.glassCard, styles.section]}>
          <Text style={styles.sectionTitle}>Hoạt động trong ngày</Text>
          <View style={styles.logsList}>
            {logs.map((log) => (
              <View key={log.id} style={styles.logItem}>
                <View style={styles.logContent}>
                  <View style={[
                    styles.logBadge,
                    log.category === 'Chỉ số' && { backgroundColor: COLORS.indigoBg },
                    log.category === 'Nước uống' && { backgroundColor: COLORS.cyanBg },
                    log.category === 'Hoạt động' && { backgroundColor: COLORS.emeraldBg }
                  ]}>
                    <Text style={[
                      styles.logBadgeText,
                      log.category === 'Chỉ số' && { color: COLORS.primary },
                      log.category === 'Nước uống' && { color: COLORS.cyan },
                      log.category === 'Hoạt động' && { color: COLORS.emerald }
                    ]}>
                      {log.category}
                    </Text>
                  </View>
                  <Text style={styles.logDetails}>{log.details}</Text>
                </View>
                <Text style={styles.logTime}>{log.time}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContainer: {
    padding: 16,
    gap: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
  },
  metricSub: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  section: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 12,
  },
  sectionDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  quickWaterRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  quickWaterBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.cardBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
  },
  quickWaterText: {
    color: '#FFF',
    fontWeight: '600',
  },
  manualWaterContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  waterSaveBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  formRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  formCol: {
    flex: 1,
  },
  activitySelectionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
  },
  actBtnActive: {
    backgroundColor: COLORS.emerald,
    borderColor: COLORS.emerald,
  },
  actText: {
    color: '#FFF',
    fontSize: 13,
  },
  logsList: {
    gap: 10,
  },
  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: COLORS.cardBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 12,
  },
  logContent: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 6,
  },
  logBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  logBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  logDetails: {
    color: '#FFF',
    fontSize: 13,
  },
  logTime: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginLeft: 10,
  },
});
