import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import apiClient from '../apiClient';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const lastCheckedPathRef = useRef(null);
    const checkingRef = useRef(false);
    const [auth, setAuth] = useState({
        loading: true,
        isLoggedIn: false,
        user: null,
    });

    useEffect(() => {
        const isLoginPage = location.pathname === '/admin' || location.pathname === '/admin/';
        if (isLoginPage) {
            lastCheckedPathRef.current = location.pathname;
            setAuth({ loading: false, isLoggedIn: false, user: null });
            return;
        }

        if (!location.pathname.startsWith('/admin')) return;
        if (lastCheckedPathRef.current === location.pathname || checkingRef.current) return;

        lastCheckedPathRef.current = location.pathname;
        checkingRef.current = true;
        setAuth((current) => ({ ...current, loading: true }));

        apiClient.get('/api/adminLogin', { withCredentials: true })
            .then((res) => {
                if (res.data.isLoggedIn) {
                    setAuth({
                        loading: false,
                        isLoggedIn: true,
                        user: res.data.user,
                    });
                } else {
                    setAuth({ loading: false, isLoggedIn: false, user: null });
                    navigate('/admin', { replace: true });
                }
            })
            .catch(() => {
                setAuth({ loading: false, isLoggedIn: false, user: null });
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
