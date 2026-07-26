import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Heart, Droplet, Activity, Scale, Plus } from 'lucide-react';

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
    { name: 'Thứ 2', weight: 62.5, heartRate: 72, water: 1200 },
    { name: 'Thứ 3', weight: 62.4, heartRate: 74, water: 1500 },
    { name: 'Thứ 4', weight: 62.1, heartRate: 70, water: 1800 },
    { name: 'Thứ 5', weight: 62.2, heartRate: 75, water: 1600 },
    { name: 'Thứ 6', weight: 62.0, heartRate: 71, water: 2000 },
    { name: 'Thứ 7', weight: 61.8, heartRate: 73, water: 2200 },
    { name: 'Chủ Nhật', weight: 61.9, heartRate: 69, water: 1700 },
  ];

  const [metrics, setMetrics] = useState({
    weight: 61.9,
    systolic: 120,
    diastolic: 80,
    heartRate: 69,
    water: 1700,
    activityMinutes: 45,
    calories: 320
  });

  const [logs, setLogs] = useState<LogItem[]>([
    { id: 1, category: 'Chỉ số', details: 'Cân nặng: 61.9kg, Huyết áp: 120/80, Nhịp tim: 69bpm', time: '08:00 sáng' },
    { id: 2, category: 'Nước uống', details: 'Uống 500ml nước lọc', time: '10:30 sáng' },
    { id: 3, category: 'Hoạt động', details: 'Gym: 45 phút, Tiêu hao 320 calo', time: '05:30 chiều' },
  ]);

  const [metricForm, setMetricForm] = useState({ weight: '', systolic: '', diastolic: '', heartRate: '' });
  const [activityForm, setActivityForm] = useState({ type: 'Chạy bộ', duration: '', calories: '' });
  const [waterForm, setWaterForm] = useState({ amount: '' });

  const handleMetricSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMetrics(prev => ({
      ...prev,
      weight: metricForm.weight ? Number(metricForm.weight) : prev.weight,
      systolic: metricForm.systolic ? Number(metricForm.systolic) : prev.systolic,
      diastolic: metricForm.diastolic ? Number(metricForm.diastolic) : prev.diastolic,
      heartRate: metricForm.heartRate ? Number(metricForm.heartRate) : prev.heartRate,
    }));
    
    setLogs(prev => [
      {
        id: Date.now(),
        category: 'Chỉ số',
        details: `Cân nặng: ${metricForm.weight}kg, Huyết áp: ${metricForm.systolic}/${metricForm.diastolic}, Nhịp tim: ${metricForm.heartRate}bpm`,
        time: 'Vừa xong'
      },
      ...prev
    ]);
    setMetricForm({ weight: '', systolic: '', diastolic: '', heartRate: '' });
  };

  const handleActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMetrics(prev => ({
      ...prev,
      activityMinutes: prev.activityMinutes + Number(activityForm.duration),
      calories: prev.calories + Number(activityForm.calories)
    }));

    setLogs(prev => [
      {
        id: Date.now(),
        category: 'Hoạt động',
        details: `${activityForm.type}: ${activityForm.duration} phút, Tiêu hao ${activityForm.calories} calo`,
        time: 'Vừa xong'
      },
      ...prev
    ]);
    setActivityForm({ type: 'Chạy bộ', duration: '', calories: '' });
  };

  const handleWaterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountVal = Number(waterForm.amount);
    setMetrics(prev => ({ ...prev, water: prev.water + amountVal }));
    setLogs(prev => [
      {
        id: Date.now(),
        category: 'Nước uống',
        details: `Uống ${amountVal}ml nước`,
        time: 'Vừa xong'
      },
      ...prev
    ]);
    setWaterForm({ amount: '' });
  };

  const addQuickWater = (ml: number) => {
    setMetrics(prev => ({ ...prev, water: prev.water + ml }));
    setLogs(prev => [
      { id: Date.now(), category: 'Nước uống', details: `Uống nhanh ${ml}ml nước`, time: 'Vừa xong' },
      ...prev
    ]);
  };

  return (
    <div className="space-y-8">
      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <span className="text-gray-400 text-sm font-medium">Cân nặng hiện tại</span>
            <h3 className="text-3xl font-bold text-white mt-1">{metrics.weight} kg</h3>
            <span className="text-xs text-indigo-400 font-semibold mt-2 block">Cơ thể ổn định</span>
          </div>
          <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
            <Scale size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <span className="text-gray-400 text-sm font-medium">Huyết áp / Nhịp tim</span>
            <h3 className="text-3xl font-bold text-white mt-1">{metrics.systolic}/{metrics.diastolic}</h3>
            <span className="text-xs text-red-400 font-semibold mt-2 block">❤ {metrics.heartRate} bpm</span>
          </div>
          <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 pulse-primary">
            <Heart size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <span className="text-gray-400 text-sm font-medium">Lượng nước uống</span>
            <h3 className="text-3xl font-bold text-white mt-1">{metrics.water} ml</h3>
            <span className="text-xs text-cyan-400 font-semibold mt-2 block">Mục tiêu: 2000 ml</span>
          </div>
          <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400">
            <Droplet size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex items-center justify-between">
          <div>
            <span className="text-gray-400 text-sm font-medium">Luyện tập hôm nay</span>
            <h3 className="text-3xl font-bold text-white mt-1">{metrics.activityMinutes} phút</h3>
            <span className="text-xs text-emerald-400 font-semibold mt-2 block">🔥 {metrics.calories} kcal đã đốt</span>
          </div>
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
            <Activity size={24} />
          </div>
        </div>
      </div>

      {/* Chart & Quick Action */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts chart */}
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-white mb-6 font-sans">Biểu đồ chỉ số sức khỏe trong tuần</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111622', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                <Area type="monotone" dataKey="water" name="Nước uống (ml)" stroke="#06b6d4" fillOpacity={1} fill="url(#colorWater)" />
                <Area type="monotone" dataKey="heartRate" name="Nhịp tim (bpm)" stroke="#ef4444" fillOpacity={1} fill="url(#colorHeart)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Log Water */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Ghi nhận nhanh nước uống</h3>
            <p className="text-sm text-gray-400 mb-6">Uống đủ nước giúp thanh lọc cơ thể và duy trì năng lượng suốt ngày.</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => addQuickWater(250)}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
              >
                <Plus size={16} /> 250ml
              </button>
              <button
                onClick={() => addQuickWater(500)}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
              >
                <Plus size={16} /> 500ml
              </button>
            </div>
          </div>

          <form onSubmit={handleWaterSubmit} className="mt-8 border-t border-white/5 pt-6">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Nhập thủ công</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Ví dụ: 330 (ml)"
                value={waterForm.amount}
                onChange={(e) => setWaterForm({ amount: e.target.value })}
                className="flex-1 bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 text-sm"
                required
              />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 rounded-lg text-sm transition-all cursor-pointer">
                Lưu
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Grid forms log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Metric log form */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Ghi nhận chỉ số sinh học</h3>
          <form onSubmit={handleMetricSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Cân nặng (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="62.5"
                  value={metricForm.weight}
                  onChange={(e) => setMetricForm(prev => ({ ...prev, weight: e.target.value }))}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Nhịp tim (bpm)</label>
                <input
                  type="number"
                  placeholder="72"
                  value={metricForm.heartRate}
                  onChange={(e) => setMetricForm(prev => ({ ...prev, heartRate: e.target.value }))}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Huyết áp tâm thu</label>
                <input
                  type="number"
                  placeholder="120"
                  value={metricForm.systolic}
                  onChange={(e) => setMetricForm(prev => ({ ...prev, systolic: e.target.value }))}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Huyết áp tâm trương</label>
                <input
                  type="number"
                  placeholder="80"
                  value={metricForm.diastolic}
                  onChange={(e) => setMetricForm(prev => ({ ...prev, diastolic: e.target.value }))}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-all cursor-pointer">
              Lưu chỉ số cơ thể
            </button>
          </form>
        </div>

        {/* Activity log form */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-6">Ghi nhận hoạt động luyện tập</h3>
          <form onSubmit={handleActivitySubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Loại hoạt động</label>
              <select
                value={activityForm.type}
                onChange={(e) => setActivityForm(prev => ({ ...prev, type: e.target.value }))}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
              >
                <option value="Chạy bộ">🏃 Chạy bộ</option>
                <option value="Gym">💪 Luyện tập Gym</option>
                <option value="Đạp xe">🚴 Đạp xe</option>
                <option value="Bơi lội">🏊 Bơi lội</option>
                <option value="Yoga">🧘 Yoga</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Thời gian (phút)</label>
                <input
                  type="number"
                  placeholder="30"
                  value={activityForm.duration}
                  onChange={(e) => setActivityForm(prev => ({ ...prev, duration: e.target.value }))}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Calo tiêu thụ (kcal)</label>
                <input
                  type="number"
                  placeholder="200"
                  value={activityForm.calories}
                  onChange={(e) => setActivityForm(prev => ({ ...prev, calories: e.target.value }))}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-all cursor-pointer">
              Lưu nhật ký hoạt động
            </button>
          </form>
        </div>
      </div>

      {/* Logs section */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-white mb-6 font-sans">Hoạt động trong ngày</h3>
        <div className="space-y-4">
          {logs.map(log => (
            <div key={log.id} className="flex justify-between items-center p-4 bg-white/5 border border-white/5 rounded-xl">
              <div>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  log.category === 'Chỉ số' ? 'bg-indigo-500/10 text-indigo-400' :
                  log.category === 'Nước uống' ? 'bg-cyan-500/10 text-cyan-400' :
                  'bg-emerald-500/10 text-emerald-400'
                }`}>
                  {log.category}
                </span>
                <p className="text-sm text-gray-300 mt-2">{log.details}</p>
              </div>
              <span className="text-xs text-gray-500 font-medium">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
