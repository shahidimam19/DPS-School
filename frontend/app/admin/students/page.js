'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminStudentsPage() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', rollNo: '', class: 'Class 1', section: 'A', guardianName: '', guardianPhone: '', address: '', dateOfBirth: '', isActive: true });
    const [search, setSearch] = useState('');

    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/students/all`, { headers }); const d = await r.json(); if (d.success) setStudents(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const openEdit = (s) => { setEditing(s._id); setForm({ name: s.name, rollNo: s.rollNo, class: s.class, section: s.section, guardianName: s.guardianName, guardianPhone: s.guardianPhone, address: s.address || '', dateOfBirth: s.dateOfBirth?.slice(0, 10) || '', isActive: s.isActive }); setModal(true); };

    const handleSave = async e => {
        e.preventDefault();
        const url = editing ? `${API_BASE}/students/${editing}` : `${API_BASE}/students`;
        try {
            const res = await fetch(url, { method: editing ? 'PUT' : 'POST', headers, body: JSON.stringify(form) });
            const data = await res.json();
            if (data.success) { toast.success('Saved!'); setModal(false); load(); } else toast.error(data.message);
        } catch { toast.error('Error'); }
    };

    const filtered = students.filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.includes(search));
    const classes = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>👨‍🎓 Students</h1><p className={styles.adminSubtitle}>{students.length} enrolled students</p></div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <input className="form-control" style={{ width: 220 }} placeholder="Search by name or roll..." value={search} onChange={e => setSearch(e.target.value)} />
                    <button onClick={() => { setEditing(null); setForm({ name: '', rollNo: '', class: 'Class 1', section: 'A', guardianName: '', guardianPhone: '', address: '', dateOfBirth: '', isActive: true }); setModal(true); }} className="btn btn-primary">+ Add Student</button>
                </div>
            </div>
            <div className={styles.adminCard}>
                {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                    <div className="table-wrapper"><table>
                        <thead><tr><th>Roll No</th><th>Name</th><th>Class</th><th>Section</th><th>Guardian</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead>
                        <tbody>
                            {filtered.map(s => (
                                <tr key={s._id}>
                                    <td><strong>{s.rollNo}</strong></td>
                                    <td>{s.name}</td>
                                    <td>{s.class}</td>
                                    <td>{s.section}</td>
                                    <td style={{ fontSize: 13 }}>{s.guardianName}</td>
                                    <td style={{ fontSize: 13 }}>{s.guardianPhone}</td>
                                    <td><span style={{ color: s.isActive ? 'var(--success)' : 'var(--error)', fontWeight: 600 }}>{s.isActive ? '● Active' : '● Inactive'}</span></td>
                                    <td><div className={styles.actionBtns}><button className={styles.btnEdit} onClick={() => openEdit(s)}>Edit</button></div></td>
                                </tr>
                            ))}
                            {filtered.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No students found.</td></tr>}
                        </tbody>
                    </table></div>
                )}
            </div>
            {modal && (
                <div className={styles.modal} onClick={() => setModal(false)}>
                    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
                        <h3 className={styles.modalTitle}>{editing ? 'Edit Student' : 'Add Student'}</h3>
                        <form onSubmit={handleSave}>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Full Name *</label><input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
                                <div className="form-group"><label>Roll Number *</label><input className="form-control" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} required /></div>
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Class *</label>
                                    <select className="form-control" value={form.class} onChange={e => setForm({ ...form, class: e.target.value })}>
                                        {classes.map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="form-group"><label>Section *</label>
                                    <select className="form-control" value={form.section} onChange={e => setForm({ ...form, section: e.target.value })}>
                                        {['A', 'B', 'C', 'D'].map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Guardian Name *</label><input className="form-control" value={form.guardianName} onChange={e => setForm({ ...form, guardianName: e.target.value })} required /></div>
                                <div className="form-group"><label>Guardian Phone *</label><input className="form-control" value={form.guardianPhone} onChange={e => setForm({ ...form, guardianPhone: e.target.value })} required /></div>
                            </div>
                            <div className="form-group"><label>Address</label><input className="form-control" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
                            <div className="form-group"><label>Date of Birth</label><input className="form-control" type="date" value={form.dateOfBirth} onChange={e => setForm({ ...form, dateOfBirth: e.target.value })} /></div>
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
