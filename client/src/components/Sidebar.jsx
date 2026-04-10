import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, Users, Settings, LogOut, ShieldCheck } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Universities', path: '/universities', icon: <GraduationCap size={20} /> },
    { name: 'Platform Content', path: '/content', icon: <ShieldCheck size={20} /> },
    { name: 'Subscriptions', path: '/subscriptions', icon: <Users size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminInfo');
    window.location.href = '/login';
  };

  return (
    <div className="sidebar" style={{
      width: '260px',
      height: '100vh',
      background: 'white',
      borderRight: '1px solid #E2E8F0',
      position: 'fixed',
      left: 0,
      top: 0,
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100
    }}>
      <div className="logo" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '10px', display: 'grid', placeItems: 'center' }}>
          <ShieldCheck color="white" />
        </div>
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>AlumniConnect</h2>
      </div>

      <nav style={{ flex: 1 }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '10px',
              marginBottom: '8px',
              transition: '0.2s',
              background: isActive ? 'var(--secondary)' : 'transparent',
              color: isActive ? 'var(--primary)' : 'var(--text-light)',
              fontWeight: isActive ? '600' : '400'
            })}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <button 
        onClick={handleLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          color: '#EF4444',
          background: 'transparent',
          width: '100%',
          marginTop: 'auto'
        }}
      >
        <LogOut size={20} />
        <span style={{ fontWeight: '600' }}>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;
