'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminContactPage() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    const headers = { Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/contact`, { headers }); const d = await r.json(); if (d.success) setMessages(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const markRead = async (id) => {
        try { await fetch(`${API_BASE}/contact/${id}/read`, { method: 'PUT', headers }); load(); } catch { }
    };

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>✉️ Contact Messages</h1><p className={styles.adminSubtitle}>{messages.length} messages total</p></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap: 24 }}>
                <div className={styles.adminCard}>
                    {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                        <div className="table-wrapper"><table>
                            <thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Date</th><th>Status</th></tr></thead>
                            <tbody>
                                {messages.map(m => (
                                    <tr key={m._id} onClick={() => { setSelected(m); if (!m.isRead) markRead(m._id); }} style={{ cursor: 'pointer', background: selected?._id === m._id ? '#eef2ff' : undefined, fontWeight: m.isRead ? 400 : 700 }}>
                                        <td>{m.name}</td>
                                        <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{m.email}</td>
                                        <td>{m.subject}</td>
                                        <td style={{ fontSize: 12 }}>{formatDate(m.createdAt)}</td>
                                        <td><span style={{ color: m.isRead ? 'var(--gray-400)' : 'var(--primary)', fontWeight: 700 }}>{m.isRead ? 'Read' : '● New'}</span></td>
                                    </tr>
                                ))}
                                {messages.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No messages yet.</td></tr>}
                            </tbody>
                        </table></div>
                    )}
                </div>
                {selected && (
                    <div className={styles.adminCard}>
                        <div className={styles.adminCardHead}>
                            <h3>Message Details</h3>
                            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>✕</button>
                        </div>
                        <div className={styles.adminCardBody}>
                            {[['From', selected.name], ['Email', selected.email], ['Phone', selected.phone || '—'], ['Subject', selected.subject], ['Sent', formatDate(selected.createdAt)]].map(([k, v]) => (
                                <div key={k} style={{ padding: '10px 0', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: 8 }}>
                                    <span style={{ width: 80, color: 'var(--gray-400)', fontSize: 13, flexShrink: 0 }}>{k}:</span>
                                    <span style={{ fontSize: 14, fontWeight: 500 }}>{v}</span>
                                </div>
                            ))}
                            <div style={{ marginTop: 20, padding: 16, background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', fontSize: 14, lineHeight: 1.8, color: 'var(--gray-700)' }}>{selected.message}</div>
                            <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} target="_blank" className="btn btn-primary" style={{ marginTop: 20, width: '100%', justifyContent: 'center', display: 'flex' }}>📧 Reply via Email</a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
