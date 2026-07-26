import { useState, useEffect } from 'react';
import { httpClient } from './shared/api/httpClient';
import './App.css';

function App() {
  const [backendStatus, setBackendStatus] = useState({
    checked: false,
    connected: false,
    message: '',
    timestamp: null
  });

  const [metrics, setMetrics] = useState({
    steps: 7420,
    sleep: 7.5,
    water: 1250,
    heartRate: 72
  });

  const [logs, setLogs] = useState([
    { id: 1, type: 'Bước chân', value: '5,000 bước', time: '08:30 sáng', note: 'Đi bộ buổi sáng' },
    { id: 2, type: 'Nước uống', value: '500 ml', time: '10:15 sáng', note: 'Sau khi họp' },
    { id: 3, type: 'Giấc ngủ', value: '7.5 giờ', time: 'Đêm qua', note: 'Ngủ sâu giấc' },
  ]);

  const [form, setForm] = useState({
    type: 'Bước chân',
    value: '',
    note: ''
  });

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const checkBackendHealth = async () => {
    try {
      const data = await httpClient.get('/health');
      if (data && data.status === 'UP') {
        setBackendStatus({
          checked: true,
          connected: true,
          message: data.message || 'Kết nối thành công API Spring Boot',
          timestamp: data.timestamp
        });
      } else {
        throw new Error('Mã trạng thái không chính xác');
      }
    } catch (error) {
      setBackendStatus({
        checked: true,
        connected: false,
        message: 'Không thể kết nối với Spring Boot (Đang chạy ở chế độ Offline)',
        timestamp: Date.now()
      });
    }
  };

  const addWater = (amount) => {
    setMetrics(prev => ({ ...prev, water: prev.water + amount }));
    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    setLogs(prev => [
      {
        id: Date.now(),
        type: 'Nước uống',
        value: `${amount} ml`,
        time: timeStr,
        note: 'Uống nhanh'
      },
      ...prev
    ]);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.value) return;

    let displayValue = form.value;
    let metricKey = '';

    if (form.type === 'Bước chân') {
      displayValue = `${Number(form.value).toLocaleString('vi-VN')} bước`;
      metricKey = 'steps';
      setMetrics(prev => ({ ...prev, steps: prev.steps + Number(form.value) }));
    } else if (form.type === 'Giấc ngủ') {
      displayValue = `${form.value} giờ`;
      metricKey = 'sleep';
      setMetrics(prev => ({ ...prev, sleep: Number(form.value) }));
    } else if (form.type === 'Nước uống') {
      displayValue = `${form.value} ml`;
      metricKey = 'water';
      setMetrics(prev => ({ ...prev, water: prev.water + Number(form.value) }));
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    setLogs(prev => [
      {
        id: Date.now(),
        type: form.type,
        value: displayValue,
        time: timeStr,
        note: form.note || 'Tự ghi nhận'
      },
      ...prev
    ]);

    setForm({
      type: 'Bước chân',
      value: '',
      note: ''
    });
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon pulse-primary"></span>
          <span>HealthTracker</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {backendStatus.checked && (
            backendStatus.connected ? (
              <span className="badge badge-success">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                API: Connected
              </span>
            ) : (
              <span className="badge badge-danger">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                API: Offline Demo
              </span>
            )
          )}
          <button className="btn btn-secondary btn-sm" onClick={checkBackendHealth} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
            Làm mới API
          </button>
        </div>
      </header>

      {/* Connection Info Alert */}
      {!backendStatus.connected && backendStatus.checked && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          color: '#f87171'
        }}>
          💡 <strong>Hướng dẫn:</strong> Backend Spring Boot hiện chưa chạy. Hãy khởi chạy ứng dụng Spring Boot bằng file <code>HealthTrackingAppApplication.java</code> (cổng 8080) để kích hoạt toàn bộ tính năng API. Hiện tại bạn vẫn có thể trải nghiệm giao diện ở chế độ Offline.
        </div>
      )}

      {/* Quick Metrics */}
      <div className="metrics-grid">
        {/* Steps */}
        <div className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Bước chân</span>
            <span style={{ color: 'var(--primary)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
            </span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {metrics.steps.toLocaleString('vi-VN')}
          </h2>
          <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '9999px', height: '6px', width: '100%', overflow: 'hidden' }}>
            <div style={{ background: 'var(--primary-gradient)', width: `${Math.min((metrics.steps / 10000) * 100, 100)}%`, height: '100%', borderRadius: '9999px' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            <span>Mục tiêu: 10,000</span>
            <span>{Math.round((metrics.steps / 10000) * 100)}%</span>
          </div>
        </div>

        {/* Sleep */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Giấc ngủ</span>
            <span style={{ color: 'var(--info)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
              </svg>
            </span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {metrics.sleep} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>giờ</span>
          </h2>
          <div style={{ fontSize: '0.85rem', color: metrics.sleep >= 7 ? 'var(--success)' : 'var(--warning)', fontWeight: 600 }}>
            {metrics.sleep >= 7 ? '✓ Đạt chuẩn (Khoẻ mạnh)' : '⚠ Ngủ thiếu giấc'}
          </div>
        </div>

        {/* Water */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Nước uống</span>
            <span style={{ color: '#38bdf8' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7Z"></path>
              </svg>
            </span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {metrics.water.toLocaleString('vi-VN')} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>ml</span>
          </h2>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button className="btn btn-secondary" onClick={() => addWater(250)} style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem', borderRadius: '4px' }}>
              +250ml
            </button>
            <button className="btn btn-secondary" onClick={() => addWater(500)} style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem', borderRadius: '4px' }}>
              +500ml
            </button>
          </div>
        </div>

        {/* Heart Rate */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Nhịp tim</span>
            <span style={{ color: 'var(--danger)' }} className="pulse-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {metrics.heartRate} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>bpm</span>
          </h2>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Trạng thái nghỉ ngơi
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="dashboard-layout">
        
        {/* Left Column: Logging Form & Logs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Action Log Form */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '1.2rem', fontWeight: 700, fontSize: '1.2rem' }}>Ghi nhận chỉ số sức khỏe mới</h3>
            <form onSubmit={handleFormSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', alignItems: 'end' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Loại chỉ số</label>
                <select 
                  value={form.type} 
                  onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value }))}
                >
                  <option value="Bước chân">👣 Bước chân</option>
                  <option value="Giấc ngủ">🌙 Giấc ngủ (giờ)</option>
                  <option value="Nước uống">💧 Nước uống (ml)</option>
                </select>
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Giá trị ({form.type === 'Bước chân' ? 'bước' : form.type === 'Giấc ngủ' ? 'giờ' : 'ml'})
                </label>
                <input 
                  type="number" 
                  placeholder={form.type === 'Bước chân' ? '5000' : form.type === 'Giấc ngủ' ? '8' : '250'}
                  value={form.value}
                  onChange={(e) => setForm(prev => ({ ...prev, value: e.target.value }))}
                  required
                />
              </div>

              <div>
                <button type="submit" className="btn" style={{ width: '100%', height: '42px' }}>
                  Ghi Nhận
                </button>
              </div>

              <div style={{ gridColumn: 'span 3', marginTop: '0.2rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Ghi chú thêm (không bắt buộc)</label>
                <input 
                  type="text" 
                  placeholder="Ví dụ: Chạy bộ tối, nước lọc..." 
                  value={form.note}
                  onChange={(e) => setForm(prev => ({ ...prev, note: e.target.value }))}
                />
              </div>
            </form>
          </div>

          {/* Activity Logs */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '1.2rem', fontWeight: 700, fontSize: '1.2rem' }}>Nhật ký hoạt động gần đây</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {logs.map((log) => (
                <div 
                  key={log.id} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.85rem 1.2rem',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid var(--surface-border)',
                    borderRadius: '12px',
                    transition: 'background var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: log.type === 'Bước chân' ? 'var(--primary)' : log.type === 'Giấc ngủ' ? 'var(--info)' : '#38bdf8'
                      }}>
                        {log.type}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>• {log.time}</span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      {log.note}
                    </div>
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {log.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Database / System Settings Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Quick Stats Panel */}
          <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)', borderColor: 'var(--surface-border-active)' }}>
            <h3 style={{ marginBottom: '1rem', fontWeight: 700 }}>Thống kê sức khoẻ</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
              Bắt đầu hành trình sống khoẻ cùng HealthTracker. Thiết lập chỉ số hàng ngày giúp bạn duy trì thói quen tốt.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Trạng thái thể chất:</span>
                <span style={{ fontWeight: 600, color: 'var(--success)' }}>Tốt</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Lượng nước hoàn thành:</span>
                <span>{Math.round((metrics.water / 2000) * 100)}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Điểm số giấc ngủ:</span>
                <span>85/100</span>
              </div>
            </div>
          </div>

          {/* System Config References */}
          <div className="glass-card">
            <h3 style={{ marginBottom: '1rem', fontWeight: 700, fontSize: '1.1rem' }}>Cấu hình hệ thống</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ display: 'block', color: 'var(--text-dim)', marginBottom: '0.2rem' }}>API Endpoint</span>
                <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.2rem 0.4rem', borderRadius: '4px', display: 'block' }}>http://localhost:8080/api</code>
              </div>

              <div>
                <span style={{ display: 'block', color: 'var(--text-dim)', marginBottom: '0.2rem' }}>H2 Database Console</span>
                <code style={{ background: 'rgba(0,0,0,0.3)', padding: '0.2rem 0.4rem', borderRadius: '4px', display: 'block', marginBottom: '0.4rem' }}>http://localhost:8080/api/h2-console</code>
                <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>User: sa | Pass: password</span>
              </div>

              <div style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <a 
                  href="http://localhost:8080/api/h2-console" 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn btn-secondary" 
                  style={{ width: '100%', fontSize: '0.8rem', padding: '0.5rem' }}
                >
                  Mở Database Console
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
