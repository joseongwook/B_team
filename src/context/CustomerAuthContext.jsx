import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import apiClient from '../apiClient';
import { normalizeSession } from './sessionAuth';

const CustomerAuthContext = createContext(null);

export function CustomerAuthProvider({ children }) {
    const [auth, setAuth] = useState({
        loading: true,
        isLoggedIn: false,
        user: null,
        error: null,
    });

    const refreshSession = useCallback(async () => {
        setAuth((current) => ({ ...current, loading: true, error: null }));

        try {
            const response = await apiClient.get('/api/login', { withCredentials: true });
            const session = normalizeSession(response.data);
            setAuth({
                loading: false,
                isLoggedIn: session.isLoggedIn,
                user: session.isLoggedIn ? session.user : null,
                error: null,
            });
            return session.isLoggedIn;
        } catch (error) {
            const status = error.response?.status;
            setAuth({
                loading: false,
                isLoggedIn: false,
                user: null,
                error: status === 401 || status === 403 ? null : error,
            });
            return false;
        }
    }, []);

    useEffect(() => {
        refreshSession();
    }, [refreshSession]);

    return (
        <CustomerAuthContext.Provider value={{ ...auth, refreshSession }}>
            {children}
        </CustomerAuthContext.Provider>
    );
}

export function useCustomerAuth() {
    return useContext(CustomerAuthContext);
}

export function RequireCustomerAuth() {
    const auth = useCustomerAuth();
    const location = useLocation();

    if (auth.loading) return <div role="status">로그인 상태 확인 중...</div>;
    if (auth.error) {
        return (
            <div role="alert">
                로그인 상태를 확인하지 못했습니다.
                <button type="button" onClick={auth.refreshSession}>다시 시도</button>
            </div>
        );
    }
    if (!auth.isLoggedIn) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}
