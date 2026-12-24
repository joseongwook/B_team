// [역할] 관리자 로그인 상태와 권한을 공유합니다.
// [흐름] 인증 조회가 끝나야 관리자 메뉴를 보여 줄지 결정할 수 있습니다.

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { clearAuthToken, fetchCurrentUser } from './jwtAuth';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const checkingRef = useRef(false);
    const [auth, setAuth] = useState({
        loading: true,
        isLoggedIn: false,
        adminYn: false,
        user: null,
    });

    const logout = () => {
        clearAuthToken();
        setAuth({ loading: false, isLoggedIn: false, adminYn: false, user: null });
        navigate('/admin', { replace: true });
    };

    useEffect(() => {
        const isLoginPage = location.pathname === '/admin' || location.pathname === '/admin/';
        if (isLoginPage) {
            setAuth({ loading: false, isLoggedIn: false, user: null, adminYn: false });
            return;
        }

        if (!location.pathname.startsWith('/admin')) return;
        if (auth.isLoggedIn && auth.adminYn) return;
        if (checkingRef.current) return;

        checkingRef.current = true;
        setAuth((current) => ({ ...current, loading: true }));

        fetchCurrentUser()
            .then((currentAuth) => {
                if (currentAuth.isLoggedIn && currentAuth.adminYn) {
                    setAuth({
                        loading: false,
                        isLoggedIn: true,
                        adminYn: currentAuth.adminYn,
                        user: currentAuth.user,
                    });
                } else {
                    clearAuthToken();
                    setAuth({ loading: false, isLoggedIn: false, user: null, adminYn: false });
                    navigate('/admin', { replace: true });
                }
            })
            .catch(() => {
                clearAuthToken();
                setAuth({ loading: false, isLoggedIn: false, user: null, adminYn: false });
                navigate('/admin', { replace: true });
            })
            .finally(() => {
                checkingRef.current = false;
            });
    }, [auth.adminYn, auth.isLoggedIn, location.pathname, navigate]);

    return (
        <AdminAuthContext.Provider value={{ ...auth, logout }}>
            {!location.pathname.match(/^\/admin\/?$/) && (auth.loading || !auth.isLoggedIn)
                ? <div role="status">관리자 로그인 확인 중...</div>
                : children}
        </AdminAuthContext.Provider>
    );
}

export function useAdminAuth() {
    return useContext(AdminAuthContext);
}
