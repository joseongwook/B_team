// [역할] 고객 화면에서 로그인 정보를 함께 사용합니다.
// [흐름] 새로고침하면 서버에서 사용자를 확인하고, 로그인이 필요한 경우 원래 주소를 기억합니다.

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import { clearAuthToken, fetchCurrentUser } from './jwtAuth';

const CustomerAuthContext = createContext(null);

export function CustomerAuthProvider({ children }) {
    const [auth, setAuth] = useState({
        loading: true,
        isLoggedIn: false,
        adminYn: false,
        user: null,
        error: null,
    });

    const refreshAuth = useCallback(async () => {
        setAuth((current) => ({ ...current, loading: true, error: null }));

        try {
            const currentAuth = await fetchCurrentUser();
            setAuth({
                loading: false,
                isLoggedIn: currentAuth.isLoggedIn,
                adminYn: currentAuth.isLoggedIn ? currentAuth.adminYn : false,
                user: currentAuth.isLoggedIn ? currentAuth.user : null,
                error: null,
            });
            return currentAuth.isLoggedIn;
        } catch (error) {
            const status = error.response?.status;
            if ([401, 403, 431].includes(status)) clearAuthToken();
            setAuth({
                loading: false,
                isLoggedIn: false,
                adminYn: false,
                user: null,
                error: [401, 403, 431].includes(status) ? null : error,
            });
            return false;
        }
    }, []);

    const logout = useCallback(() => {
        clearAuthToken();
        setAuth({ loading: false, isLoggedIn: false, adminYn: false, user: null, error: null });
    }, []);

    useEffect(() => {
        refreshAuth();
    }, [refreshAuth]);

    return (
        <CustomerAuthContext.Provider value={{ ...auth, refreshAuth, logout }}>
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
                <button type="button" onClick={auth.refreshAuth}>다시 시도</button>
            </div>
        );
    }
    if (!auth.isLoggedIn) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}
