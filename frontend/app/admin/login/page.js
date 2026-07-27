'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';
import { API_BASE } from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
            const data = await res.json();
            if (data.success) {
                localStorage.setItem('bds_admin_token', data.data.token);
                localStorage.setItem('bds_admin_user', JSON.stringify(data.data));
                toast.success(`Welcome, ${data.data.username}!`);
                router.push('/admin');
            } else { toast.error(data.message || 'Invalid credentials'); }
        } catch { toast.error('Network error. Is the backend running?'); }
        finally { setLoading(false); }
    };

    return (
        <div className={styles.loginPage}>
            <div className={styles.loginCard}>
                <div className={styles.loginHeader}>
                    <div className={styles.logoBox}>BDS</div>
                    <h1>Admin Portal</h1>
                    <p>B.D.S. Public School, Madarpur</p>
                </div>
                <form onSubmit={handleLogin} className={styles.loginForm}>
                    <div className="form-group">
                        <label>Username</label>
                        <input className="form-control" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="Enter username" required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input className="form-control" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Enter password" required />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                        {loading ? '⏳ Logging in...' : '🔐 Login'}
                    </button>
                </form>
                <div className={styles.hint}>
                    <span>Default: <strong>admin / admin123</strong></span>
                </div>
                <a href="/" className={styles.backLink}>← Back to Website</a>
            </div>
        </div>
    );
}
