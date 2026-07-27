const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
export const API_BASE = `${BACKEND_URL}/api`;

export const getAuthHeaders = () => {
    if (typeof window === 'undefined') return {};
    const token = localStorage.getItem('bds_admin_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
};

export const isUpcoming = (dateStr) => new Date(dateStr) >= new Date();
