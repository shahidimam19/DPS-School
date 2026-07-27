'use client';
import { useState } from 'react';
import styles from './page.module.css';
import { API_BASE } from '@/lib/api';
import toast from 'react-hot-toast';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
            const data = await res.json();
            if (data.success) { setSent(true); toast.success('Message sent!'); }
            else toast.error(data.message || 'Failed to send');
        } catch { toast.error('Network error.'); }
        finally { setLoading(false); }
    };

    return (
        <div>
            <div className="page-hero">
                <h1>Contact Us</h1>
                <p>We'd love to hear from you. Reach out for admissions, queries, or visits.</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Contact</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.contactGrid}>
                        {/* Info */}
                        <div className={styles.contactInfo}>
                            <div className="badge">Get In Touch</div>
                            <h2>We're Here to Help</h2>
                            <p>Have questions about admissions, school programs, or anything else? Contact us and we'll respond within 24 hours.</p>
                            <div className={styles.infoCards}>
                                {[
                                    { icon: '📍', title: 'Address', val: 'B.D.S. Public School\nMadarpur, Bihar - India' },
                                    { icon: '📞', title: 'Phone', val: '+91-XXXXXXXXXX\nMon–Sat, 8 AM – 4 PM' },
                                    { icon: '✉️', title: 'Email', val: 'info@bdspublicschool.edu.in' },
                                    { icon: '🕐', title: 'School Hours', val: 'Monday – Saturday\n8:00 AM – 3:30 PM' },
                                ].map((item, i) => (
                                    <div key={i} className={styles.infoCard}>
                                        <div className={styles.infoIcon}>{item.icon}</div>
                                        <div>
                                            <h4>{item.title}</h4>
                                            <p style={{ whiteSpace: 'pre-line' }}>{item.val}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form */}
                        <div className={styles.formCard}>
                            {sent ? (
                                <div className={styles.sentMsg}>
                                    <div style={{ fontSize: 64 }}>✅</div>
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for contacting us. We'll respond within 24 hours.</p>
                                    <button className="btn btn-primary" onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' }); }} style={{ marginTop: 20 }}>Send Another</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <h3 className={styles.formTitle}>Send a Message</h3>
                                    <div className="grid-2">
                                        <div className="form-group">
                                            <label>Full Name *</label>
                                            <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Email Address *</label>
                                            <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required />
                                        </div>
                                    </div>
                                    <div className="grid-2">
                                        <div className="form-group">
                                            <label>Phone Number</label>
                                            <input className="form-control" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
                                        </div>
                                        <div className="form-group">
                                            <label>Subject</label>
                                            <select className="form-control" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                                                {['General Inquiry', 'Admission', 'Academics', 'Fee & Payment', 'Transport', 'Other'].map(s => <option key={s}>{s}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Message *</label>
                                        <textarea className="form-control" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Write your message here..." rows={5} required />
                                    </div>
                                    <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                                        {loading ? '⏳ Sending...' : '📤 Send Message'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Map */}
                    <div className={styles.mapSection}>
                        <h3>Find Us on Map</h3>
                        <div className={styles.mapContainer}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.0!2d84.6713383!3d26.2185511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992dc190db74027%3A0xd85fe3be0056f578!2sB.D.S.+Public+School%2C+Madarpur!5e0!3m2!1sen!2sin!4v1"
                                width="100%" height="400" style={{ border: 0, borderRadius: 'var(--radius-lg)' }} allowFullScreen loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade" title="BDS Public School Location"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
