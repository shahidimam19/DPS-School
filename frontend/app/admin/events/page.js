'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

const EMPTY = { title: '', description: '', date: '', venue: 'School Premises', category: 'Other', isActive: true };

export default function AdminEventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY);

    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/events/all`, { headers }); const d = await r.json(); if (d.success) setEvents(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const openEdit = (e) => { setEditing(e._id); setForm({ title: e.title, description: e.description, date: e.date?.slice(0, 10), venue: e.venue, category: e.category, isActive: e.isActive }); setModal(true); };

    const handleSave = async e => {
        e.preventDefault();
        const url = editing ? `${API_BASE}/events/${editing}` : `${API_BASE}/events`;
        try {
            const res = await fetch(url, { method: editing ? 'PUT' : 'POST', headers, body: JSON.stringify(form) });
            const data = await res.json();
            if (data.success) { toast.success('Saved!'); setModal(false); load(); } else toast.error(data.message);
        } catch { toast.error('Error'); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete?')) return;
        await fetch(`${API_BASE}/events/${id}`, { method: 'DELETE', headers });
        toast.success('Deleted'); load();
    };

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>🗓️ Events</h1><p className={styles.adminSubtitle}>{events.length} events total</p></div>
                <button onClick={() => { setEditing(null); setForm(EMPTY); setModal(true); }} className="btn btn-primary">+ Add Event</button>
            </div>
            <div className={styles.adminCard}>
                {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                    <div className="table-wrapper"><table>
                        <thead><tr><th>Title</th><th>Date</th><th>Venue</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
                        <tbody>
                            {events.map(ev => (
                                <tr key={ev._id}>
                                    <td><strong>{ev.title}</strong><br /><span style={{ fontSize: 12, color: 'var(--gray-400)' }}>{ev.description?.slice(0, 60)}...</span></td>
                                    <td>{formatDate(ev.date)}</td>
                                    <td>{ev.venue}</td>
                                    <td><span className="tag tag-purple">{ev.category}</span></td>
                                    <td><span style={{ color: ev.isActive ? 'var(--success)' : 'var(--error)', fontWeight: 600 }}>{ev.isActive ? '● Active' : '● Inactive'}</span></td>
                                    <td><div className={styles.actionBtns}><button className={styles.btnEdit} onClick={() => openEdit(ev)}>Edit</button><button className={styles.btnDel} onClick={() => handleDelete(ev._id)}>Delete</button></div></td>
                                </tr>
                            ))}
                            {events.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No events yet.</td></tr>}
                        </tbody>
                    </table></div>
                )}
            </div>
            {modal && (
                <div className={styles.modal} onClick={() => setModal(false)}>
                    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
                        <h3 className={styles.modalTitle}>{editing ? 'Edit Event' : 'Create Event'}</h3>
                        <form onSubmit={handleSave}>
                            <div className="form-group"><label>Title *</label><input className="form-control" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
                            <div className="form-group"><label>Description *</label><textarea className="form-control" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} required /></div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Date *</label><input className="form-control" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required /></div>
                                <div className="form-group"><label>Venue</label><input className="form-control" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} /></div>
                            </div>
                            <div className="form-group"><label>Category</label>
                                <select className="form-control" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                    {['Academic', 'Sports', 'Cultural', 'Annual', 'Other'].map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>💾 Save</button>
                                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
