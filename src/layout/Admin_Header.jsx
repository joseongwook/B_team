// [역할] 관리자 화면의 상단 영역을 구성합니다.
// [흐름] AdminApp에서 본문과 분리해 페이지를 이동해도 같은 위치에 표시합니다.

import React from 'react';
import Logo from "../assets/images/logo.svg";
import { useAdminAuth } from "../context/AdminAuthContext";

function getAvatarColor(name) {
    let hash = 0;
    for (const char of name) {
        hash = (Math.imul(hash, 31) + char.codePointAt(0)) >>> 0;
    }
    return `hsl(${hash % 360}, 60%, 30%)`;
}

function AdminHeader() {
    const { isLoggedIn, user, logout } = useAdminAuth();
    const displayName = user?.userInfo?.userName?.trim() || user?.userInfo?.email?.trim() || '';
    const [initial = '?'] = displayName;
    return (
        <>
            <header className="admin_header">
                <div className="logo">
                    <h1>
                        <img src={Logo} alt="Logo"/>
                    </h1>
                </div>
                {isLoggedIn && (
                    <div className="admin_member_info">
                        <div className="AD" style={{ backgroundColor: getAvatarColor(displayName) }}>
                            <span className="char">{initial}</span>
                        </div>
                        <div className="admin_member">
                            <p>{displayName}</p>
                        </div>
                        <button type="button" onClick={logout}>로그아웃</button>
                    </div>
                )}
            </header>
        </>
    );
}

export default AdminHeader;
