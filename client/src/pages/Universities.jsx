import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Search, MoreHorizontal, Globe, Mail, MapPin } from 'lucide-react';
import UniversityModal from '../components/UniversityModal';
import { motion } from 'framer-motion';

const Universities = () => {
  const [universities, setUniversities] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUniversity, setEditingUniversity] = useState(null);
  const [loading, setLoading] = useState(true);

  const admin = JSON.parse(localStorage.getItem('adminInfo'));

  const fetchUniversities = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/universities', {
        headers: { Authorization: `Bearer ${admin.token}` }
      });
      setUniversities(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUniversities();
  }, []);

  const handleAdd = () => {
    setEditingUniversity(null);
    setShowModal(true);
  };

  const handleEdit = (uni) => {
    setEditingUniversity(uni);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this university?')) {
      try {
        await axios.delete(`http://localhost:5000/api/universities/${id}`, {
          headers: { Authorization: `Bearer ${admin.token}` }
        });
        fetchUniversities();
      } catch (err) {
        alert('Error deleting university');
      }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Universities</h1>
          <p style={{ color: '#64748B' }}>Manage partner institutions and their subscriptions.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={20} /> Add University
        </button>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden', background: 'white' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontWeight: '600', color: '#64748B', fontSize: '0.85rem' }}>UNIVERSITY</th>
              <th style={{ padding: '16px 24px', fontWeight: '600', color: '#64748B', fontSize: '0.85rem' }}>LOCATION</th>
              <th style={{ padding: '16px 24px', fontWeight: '600', color: '#64748B', fontSize: '0.85rem' }}>CONTACT</th>
              <th style={{ padding: '16px 24px', fontWeight: '600', color: '#64748B', fontSize: '0.85rem' }}>STATUS</th>
              <th style={{ padding: '16px 24px', fontWeight: '600', color: '#64748B', fontSize: '0.85rem' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>Loading...</td></tr>
            ) : universities.length === 0 ? (
              <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>No universities found.</td></tr>
            ) : universities.map((uni) => (
              <tr key={uni._id} style={{ borderBottom: '1px solid #F1F5F9', transition: '0.2s' }} className="table-row-hover">
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--secondary)', borderRadius: '8px', display: 'grid', placeItems: 'center', color: 'var(--primary)', fontWeight: '700' }}>
                      {uni.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontWeight: '600', fontSize: '0.95rem' }}>{uni.name}</p>
                      <a href={uni.website} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Globe size={12} /> {uni.website?.replace('https://', '')}
                      </a>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: '#475569' }}>
                    <MapPin size={14} /> {uni.location}
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: '#475569' }}>
                    <Mail size={14} /> {uni.contactEmail}
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 12px', 
                    borderRadius: '20px', 
                    fontSize: '0.75rem', 
                    fontWeight: '600',
                    background: uni.subscriptionStatus === 'active' ? '#D1FAE5' : '#FEE2E2',
                    color: uni.subscriptionStatus === 'active' ? '#059669' : '#DC2626'
                  }}>
                    {uni.subscriptionStatus.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => handleEdit(uni)} style={{ color: 'var(--primary)', background: 'transparent', fontWeight: '600', fontSize: '0.85rem' }}>Edit</button>
                    <button onClick={() => handleDelete(uni._id)} style={{ color: '#EF4444', background: 'transparent', fontWeight: '600', fontSize: '0.85rem' }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <UniversityModal 
          onClose={() => setShowModal(false)} 
          onSuccess={fetchUniversities}
          university={editingUniversity}
        />
      )}
    </motion.div>
  );
};

export default Universities;
