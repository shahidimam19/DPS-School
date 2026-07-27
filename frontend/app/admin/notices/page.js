'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

const EMPTY = { title: '', content: '', category: 'General', priority: 'Normal', postedBy: 'Admin', isActive: true };

export default function AdminNoticesPage() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY);

    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };

    const load = async () => {
        try {
            const res = await fetch(`${API_BASE}/notices/all`, { headers });
            const data = await res.json();
            if (data.success) setNotices(data.data);
        } catch { } finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true); };
    const openEdit = (n) => { setEditing(n._id); setForm({ title: n.title, content: n.content, category: n.category, priority: n.priority, postedBy: n.postedBy, isActive: n.isActive }); setModal(true); };

    const handleSave = async e => {
        e.preventDefault();
        const url = editing ? `${API_BASE}/notices/${editing}` : `${API_BASE}/notices`;
        const method = editing ? 'PUT' : 'POST';
        try {
            const res = await fetch(url, { method, headers, body: JSON.stringify(form) });
            const data = await res.json();
            if (data.success) { toast.success(editing ? 'Notice updated!' : 'Notice created!'); setModal(false); load(); }
            else toast.error(data.message);
        } catch { toast.error('Error saving notice'); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this notice?')) return;
        try {
            await fetch(`${API_BASE}/notices/${id}`, { method: 'DELETE', headers });
            toast.success('Deleted'); load();
        } catch { toast.error('Error deleting'); }
    };

    const priorityColor = { Low: 'tag-blue', Normal: 'tag-blue', High: 'tag-gold', Urgent: 'tag-red' };

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>📋 Notice Board</h1><p className={styles.adminSubtitle}>{notices.length} notices total</p></div>
                <button onClick={openCreate} className="btn btn-primary">+ Add Notice</button>
            </div>
            <div className={styles.adminCard}>
                {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                    <div className="table-wrapper">
                        <table>
                            <thead><tr><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
                            <tbody>
                                {notices.map(n => (
                                    <tr key={n._id}>
                                        <td><strong>{n.title}</strong></td>
                                        <td><span className={`tag tag-blue`}>{n.category}</span></td>
                                        <td><span className={`tag ${priorityColor[n.priority]}`}>{n.priority}</span></td>
                                        <td><span style={{ color: n.isActive ? 'var(--success)' : 'var(--error)', fontWeight: 600 }}>{n.isActive ? '● Active' : '● Inactive'}</span></td>
                                        <td>{formatDate(n.createdAt)}</td>
                                        <td>
                                            <div className={styles.actionBtns}>
                                                <button className={styles.btnEdit} onClick={() => openEdit(n)}>Edit</button>
                                                <button className={styles.btnDel} onClick={() => handleDelete(n._id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {notices.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No notices yet. Create one!</td></tr>}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {modal && (
                <div className={styles.modal} onClick={() => setModal(false)}>
                    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
                        <h3 className={styles.modalTitle}>{editing ? 'Edit Notice' : 'Create Notice'}</h3>
                        <form onSubmit={handleSave}>
                            <div className="form-group"><label>Title *</label><input className="form-control" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
                            <div className="form-group"><label>Content *</label><textarea className="form-control" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={4} required /></div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Category</label>
                                    <select className="form-control" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                        {['General', 'Exam', 'Holiday', 'Event', 'Admission', 'Other'].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="form-group"><label>Priority</label>
                                    <select className="form-control" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                                        {['Low', 'Normal', 'High', 'Urgent'].map(p => <option key={p}>{p}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="form-group"><label>Posted By</label><input className="form-control" value={form.postedBy} onChange={e => setForm({ ...form, postedBy: e.target.value })} /></div>
                            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <input type="checkbox" id="isActive" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} style={{ width: 18, height: 18 }} />
                                <label htmlFor="isActive" style={{ marginBottom: 0 }}>Active (visible on public site)</label>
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
