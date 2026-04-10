import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const UniversityModal = ({ onClose, onSuccess, university }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    website: '',
    contactEmail: '',
    subscriptionStatus: 'active'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (university) {
      setFormData({
        name: university.name,
        location: university.location,
        website: university.website,
        contactEmail: university.contactEmail,
        subscriptionStatus: university.subscriptionStatus
      });
    }
  }, [university]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const admin = JSON.parse(localStorage.getItem('adminInfo'));
    const config = { headers: { Authorization: `Bearer ${admin.token}` } };

    try {
      if (university) {
        await axios.put(`http://localhost:5000/api/universities/${university._id}`, formData, config);
      } else {
        await axios.post('http://localhost:5000/api/universities', formData, config);
      }
      onSuccess();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(4px)',
      display: 'grid',
      placeItems: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-card" style={{ background: 'white', width: '100%', maxWidth: '500px', padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700' }}>{university ? 'Edit University' : 'Add New University'}</h2>
          <button onClick={onClose} style={{ background: 'transparent', color: '#64748B' }}><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>University Name</label>
              <input 
                type="text" 
                className="modal-input"
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0', outline: 'none' }}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Location</label>
              <input 
                type="text" 
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0', outline: 'none' }}
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Website</label>
                <input 
                  type="text" 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0', outline: 'none' }}
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Contact Email</label>
                <input 
                  type="email" 
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0', outline: 'none' }}
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Subscription Status</label>
              <select 
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0', outline: 'none', background: 'white' }}
                value={formData.subscriptionStatus}
                onChange={(e) => setFormData({...formData, subscriptionStatus: e.target.value})}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '10px' }} disabled={loading}>
              {loading ? 'Saving...' : university ? 'Update University' : 'Add University'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UniversityModal;
