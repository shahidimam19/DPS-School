'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

const EMPTY = { name: '', designation: 'Teacher', subject: '', qualification: '', experience: '', phone: '', email: '', bio: '' };

export default function AdminTeachersPage() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY);

    const authHeaders = { Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/teachers/all`, { headers: authHeaders }); const d = await r.json(); if (d.success) setTeachers(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const openEdit = (t) => { setEditing(t._id); setForm({ name: t.name, designation: t.designation, subject: t.subject, qualification: t.qualification, experience: t.experience, phone: t.phone, email: t.email, bio: t.bio }); setModal(true); };

    const handleSave = async e => {
        e.preventDefault();
        const url = editing ? `${API_BASE}/teachers/${editing}` : `${API_BASE}/teachers`;
        const formData = new FormData();
        Object.entries(form).forEach(([k, v]) => formData.append(k, v));
        try {
            const res = await fetch(url, { method: editing ? 'PUT' : 'POST', headers: authHeaders, body: formData });
            const data = await res.json();
            if (data.success) { toast.success('Saved!'); setModal(false); load(); } else toast.error(data.message);
        } catch { toast.error('Error'); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete teacher?')) return;
        await fetch(`${API_BASE}/teachers/${id}`, { method: 'DELETE', headers: authHeaders });
        toast.success('Deleted'); load();
    };

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>👨‍🏫 Teachers</h1><p className={styles.adminSubtitle}>{teachers.length} staff members</p></div>
                <button onClick={() => { setEditing(null); setForm(EMPTY); setModal(true); }} className="btn btn-primary">+ Add Teacher</button>
            </div>
            <div className={styles.adminCard}>
                {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                    <div className="table-wrapper"><table>
                        <thead><tr><th>Name</th><th>Designation</th><th>Subject</th><th>Qualification</th><th>Experience</th><th>Actions</th></tr></thead>
                        <tbody>
                            {teachers.map(t => (
                                <tr key={t._id}>
                                    <td><strong>{t.name}</strong></td>
                                    <td>{t.designation}</td>
                                    <td><span className="tag tag-blue">{t.subject}</span></td>
                                    <td style={{ fontSize: 13 }}>{t.qualification}</td>
                                    <td>{t.experience || '—'}</td>
                                    <td><div className={styles.actionBtns}><button className={styles.btnEdit} onClick={() => openEdit(t)}>Edit</button><button className={styles.btnDel} onClick={() => handleDelete(t._id)}>Delete</button></div></td>
                                </tr>
                            ))}
                            {teachers.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No teachers yet.</td></tr>}
                        </tbody>
                    </table></div>
                )}
            </div>
            {modal && (
                <div className={styles.modal} onClick={() => setModal(false)}>
                    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
                        <h3 className={styles.modalTitle}>{editing ? 'Edit Teacher' : 'Add Teacher'}</h3>
                        <form onSubmit={handleSave}>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Name *</label><input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
                                <div className="form-group"><label>Designation</label>
                                    <select className="form-control" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })}>
                                        {['Principal', 'Vice Principal', 'HOD', 'Senior Teacher', 'Teacher', 'Assistant Teacher', 'PTI', 'Other'].map(d => <option key={d}>{d}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Subject *</label><input className="form-control" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required /></div>
                                <div className="form-group"><label>Qualification *</label><input className="form-control" value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} required /></div>
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Experience</label><input className="form-control" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 10 years" /></div>
                                <div className="form-group"><label>Phone</label><input className="form-control" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                            </div>
                            <div className="form-group"><label>Email</label><input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                            <div className="form-group"><label>Bio</label><textarea className="form-control" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={3} /></div>
                            <div style={{ display: 'flex', gap: 12 }}>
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
