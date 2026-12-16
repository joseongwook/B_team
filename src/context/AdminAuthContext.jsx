import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import apiClient from '../apiClient';
import { normalizeSession } from './sessionAuth';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const lastCheckedPathRef = useRef(null);
    const checkingRef = useRef(false);
    const [auth, setAuth] = useState({
        loading: true,
        isLoggedIn: false,
        adminYn: false,
        user: null,
    });

    useEffect(() => {
        const isLoginPage = location.pathname === '/admin' || location.pathname === '/admin/';
        if (isLoginPage) {
            lastCheckedPathRef.current = location.pathname;
            setAuth({ loading: false, isLoggedIn: false, user: null, adminYn: false });
            return;
        }

        if (!location.pathname.startsWith('/admin')) return;

        if (lastCheckedPathRef.current === location.pathname || checkingRef.current) return;

        lastCheckedPathRef.current = location.pathname;
        checkingRef.current = true;
        setAuth((current) => ({ ...current, loading: true }));

        apiClient.get('/api/adminLogin', { withCredentials: true })
            .then((res) => {
                const session = normalizeSession(res.data);
                if (session.isLoggedIn && session.adminYn) {
                    setAuth({
                        loading: false,
                        isLoggedIn: true,
                        adminYn: session.adminYn,
                        user: session.user,
                    });
                } else {
                    setAuth({ loading: false, isLoggedIn: false, user: null, adminYn: false });
                    navigate('/admin', { replace: true });
                }
            })
            .catch(() => {
                setAuth({ loading: false, isLoggedIn: false, user: null, adminYn: false });
                navigate('/admin', { replace: true });
            })
            .finally(() => {
                checkingRef.current = false;
            });
    }, [location.pathname, navigate]);

    return (
        <AdminAuthContext.Provider value={auth}>
            {children}
        </AdminAuthContext.Provider>
    );
}

export function useAdminAuth() {
    return useContext(AdminAuthContext);
}
