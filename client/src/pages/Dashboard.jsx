import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { GraduationCap, Users, CreditCard, Activity, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, trend, color }) => (
  <div className="glass-card" style={{ padding: '24px', flex: 1, minWidth: '240px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
      <div style={{ 
        width: '48px', 
        height: '48px', 
        background: `${color}15`, 
        color: color, 
        borderRadius: '12px', 
        display: 'grid', 
        placeItems: 'center' 
      }}>
        {icon}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10B981', fontSize: '0.85rem', fontWeight: '600' }}>
        <TrendingUp size={16} />
        {trend}
      </div>
    </div>
    <p style={{ color: '#64748B', fontSize: '0.9rem', fontWeight: '500' }}>{title}</p>
    <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginTop: '4px' }}>{value}</h3>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUniversities: 0,
    totalAlumni: 0,
    activeSubscriptions: 0,
    pendingRequests: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const admin = JSON.parse(localStorage.getItem('adminInfo'));
        const { data } = await axios.get('http://localhost:5000/api/superadmin/stats', {
          headers: { Authorization: `Bearer ${admin.token}` }
        });
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Hello, Super Admin!</h1>
        <p style={{ color: '#64748B' }}>Here's what's happening across the platform today.</p>
      </div>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        <StatCard 
          title="Total Universities" 
          value={stats.totalUniversities} 
          icon={<GraduationCap size={24} />} 
          trend="+12%" 
          color="#0066FF" 
        />
        <StatCard 
          title="Active Alumni" 
          value={stats.totalAlumni} 
          icon={<Users size={24} />} 
          trend="+5%" 
          color="#8B5CF6" 
        />
        <StatCard 
          title="Revenue (MRR)" 
          value="$12,450" 
          icon={<CreditCard size={24} />} 
          trend="+8%" 
          color="#10B981" 
        />
        <StatCard 
          title="Pending Approvals" 
          value={stats.pendingRequests} 
          icon={<Activity size={24} />} 
          trend="0%" 
          color="#F59E0B" 
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Recent University Additions</h3>
          <p style={{ color: '#64748B', fontSize: '0.9rem' }}>You haven't added any universities yet. Head to the Universities tab to start.</p>
        </div>
        
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>System Health</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['API Server', 'Database', 'Storage'].map(item => (
              <div key={item} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem' }}>{item}</span>
                <span style={{ padding: '4px 10px', background: '#D1FAE5', color: '#059669', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700' }}>Operational</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
