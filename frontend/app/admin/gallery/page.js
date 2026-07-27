'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE } from '@/lib/api';
import toast from 'react-hot-toast';

const EMPTY = { title: '', imageUrl: '', category: 'Event', description: '' };

export default function AdminGalleryPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [file, setFile] = useState(null);
    const [editing, setEditing] = useState(null);

    const headers = { Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/gallery/all`, { headers }); const d = await r.json(); if (d.success) setItems(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const handleSave = async e => {
        e.preventDefault();
        const url = editing ? `${API_BASE}/gallery/${editing}` : `${API_BASE}/gallery`;
        const formData = new FormData();
        formData.append('title', form.title);
        formData.append('category', form.category);
        formData.append('description', form.description);
        if (file) formData.append('image', file);
        else if (form.imageUrl) formData.append('imageUrl', form.imageUrl);
        try {
            const res = await fetch(url, { method: editing ? 'PUT' : 'POST', headers, body: formData });
            const data = await res.json();
            if (data.success) { toast.success('Saved!'); setModal(false); setFile(null); load(); } else toast.error(data.message);
        } catch { toast.error('Error'); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete?')) return;
        await fetch(`${API_BASE}/gallery/${id}`, { method: 'DELETE', headers });
        toast.success('Deleted'); load();
    };

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>🖼️ Gallery</h1><p className={styles.adminSubtitle}>{items.length} photos</p></div>
                <button onClick={() => { setEditing(null); setForm(EMPTY); setFile(null); setModal(true); }} className="btn btn-primary">+ Add Photo</button>
            </div>
            <div className={styles.adminCard}>
                {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, padding: 24 }}>
                        {items.map(item => (
                            <div key={item._id} style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', background: 'white' }}>
                                <div style={{ height: 160, background: 'var(--gray-200)', overflow: 'hidden' }}>
                                    <img src={item.imageUrl.startsWith('/') ? `${process.env.NEXT_PUBLIC_API_URL}${item.imageUrl}` : item.imageUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.src = '/placeholder.jpg'} />
                                </div>
                                <div style={{ padding: '10px 12px' }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span className="tag tag-blue" style={{ fontSize: 11 }}>{item.category}</span>
                                        <button className={styles.btnDel} style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => handleDelete(item._id)}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {items.length === 0 && <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--gray-400)' }}>No gallery photos yet. Add some!</div>}
                    </div>
                )}
            </div>
            {modal && (
                <div className={styles.modal} onClick={() => setModal(false)}>
                    <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
                        <h3 className={styles.modalTitle}>Add Gallery Photo</h3>
                        <form onSubmit={handleSave}>
                            <div className="form-group"><label>Title *</label><input className="form-control" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
                            <div className="form-group"><label>Category</label>
                                <select className="form-control" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                    {['Campus', 'Events', 'Sports', 'Cultural', 'Academic', 'Other'].map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="form-group"><label>Upload Photo</label><input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} className="form-control" /></div>
                            <div className="form-group"><label>OR Image URL</label><input className="form-control" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." /></div>
                            <div className="form-group"><label>Description</label><textarea className="form-control" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} /></div>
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
