import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Navbar = () => {
  const admin = JSON.parse(localStorage.getItem('adminInfo') || '{}');

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 0',
      borderBottom: '1px solid #E2E8F0',
      marginBottom: '20px'
    }}>
      <div className="search-bar" style={{
        background: 'white',
        padding: '8px 16px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '300px',
        border: '1px solid #E2E8F0'
      }}>
        <Search size={18} color="#64748B" />
        <input 
          type="text" 
          placeholder="Search everything..." 
          style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%' }}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Bell size={20} color="#64748B" />
          <span style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            width: '8px',
            height: '8px',
            background: '#EF4444',
            borderRadius: '50%',
            border: '2px solid white'
          }}></span>
        </div>

        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          padding: '6px 12px',
          background: 'white',
          borderRadius: '30px',
          border: '1px solid #E2E8F0'
        }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.85rem', fontWeight: '600', m: 0 }}>{admin.name || 'Super Admin'}</p>
            <p style={{ fontSize: '0.75rem', color: '#64748B', m: 0 }}>Platform Owner</p>
          </div>
          <div style={{ 
            width: '35px', 
            height: '35px', 
            background: 'var(--secondary)', 
            borderRadius: '50%', 
            display: 'grid', 
            placeItems: 'center' 
          }}>
            <User size={18} color="var(--primary)" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
