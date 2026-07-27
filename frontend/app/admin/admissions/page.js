'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

const statusColors = { Pending: 'tag-blue', 'Under Review': 'tag-gold', Approved: 'tag-green', Rejected: 'tag-red' };

export default function AdminAdmissionsPage() {
    const [admissions, setAdmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/admissions`, { headers }); const d = await r.json(); if (d.success) setAdmissions(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const updateStatus = async (id, status) => {
        try {
            await fetch(`${API_BASE}/admissions/${id}`, { method: 'PUT', headers, body: JSON.stringify({ status }) });
            toast.success(`Status updated to ${status}`);
            setSelected(prev => prev?._id === id ? { ...prev, status } : prev);
            load();
        } catch { toast.error('Error updating status'); }
    };

    const counts = ['Pending', 'Under Review', 'Approved', 'Rejected'].map(s => ({ label: s, count: admissions.filter(a => a.status === s).length }));

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>📩 Admissions</h1><p className={styles.adminSubtitle}>{admissions.length} total enquiries</p></div>
            </div>

            <div className={styles.statsRow}>
                {counts.map(c => (
                    <div key={c.label} className={styles.statBox} style={{ borderLeftColor: { Pending: 'var(--primary)', 'Under Review': 'var(--warning)', Approved: 'var(--success)', Rejected: 'var(--error)' }[c.label] }}>
                        <div className={styles.statBoxNum}>{c.count}</div>
                        <div className={styles.statBoxLabel}>{c.label}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 24 }}>
                <div className={styles.adminCard}>
                    {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                        <div className="table-wrapper"><table>
                            <thead><tr><th>Student Name</th><th>Class</th><th>Guardian</th><th>Phone</th><th>Date</th><th>Status</th></tr></thead>
                            <tbody>
                                {admissions.map(a => (
                                    <tr key={a._id} onClick={() => setSelected(a)} style={{ cursor: 'pointer', background: selected?._id === a._id ? '#eef2ff' : undefined }}>
                                        <td><strong>{a.studentName}</strong></td>
                                        <td>{a.applyingForClass}</td>
                                        <td>{a.guardianName}</td>
                                        <td>{a.guardianPhone}</td>
                                        <td style={{ fontSize: 12 }}>{formatDate(a.createdAt)}</td>
                                        <td><span className={`tag ${statusColors[a.status]}`}>{a.status}</span></td>
                                    </tr>
                                ))}
                                {admissions.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No admissions yet.</td></tr>}
                            </tbody>
                        </table></div>
                    )}
                </div>

                {selected && (
                    <div className={styles.adminCard}>
                        <div className={styles.adminCardHead}>
                            <h3>Application Details</h3>
                            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>✕</button>
                        </div>
                        <div className={styles.adminCardBody}>
                            {[['Student', selected.studentName], ['Date of Birth', formatDate(selected.dateOfBirth)], ['Applying for', selected.applyingForClass], ['Guardian', selected.guardianName], ['Phone', selected.guardianPhone], ['Email', selected.guardianEmail || '—'], ['Address', selected.address], ['Previous School', selected.previousSchool || '—'], ['Applied on', formatDate(selected.createdAt)]].map(([k, v]) => (
                                <div key={k} style={{ padding: '10px 0', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: 8 }}>
                                    <span style={{ width: 120, color: 'var(--gray-400)', fontSize: 13, flexShrink: 0 }}>{k}:</span>
                                    <span style={{ fontSize: 14, fontWeight: 500 }}>{v}</span>
                                </div>
                            ))}
                            {selected.message && <div style={{ marginTop: 16, padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', fontSize: 14, color: 'var(--gray-600)' }}><strong>Message:</strong><br />{selected.message}</div>}
                            <div style={{ marginTop: 20 }}>
                                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', display: 'block', marginBottom: 8 }}>Update Status:</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {['Pending', 'Under Review', 'Approved', 'Rejected'].map(s => (
                                        <button key={s} onClick={() => updateStatus(selected._id, s)}
                                            className={`btn btn-sm ${selected.status === s ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: 12 }}>
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
