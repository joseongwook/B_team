// [역할] 관리자 화면의 상단 영역을 구성합니다.
// [흐름] AdminApp에서 본문과 분리해 페이지를 이동해도 같은 위치에 표시합니다.

import React from 'react';
import Logo from "../assets/images/logo.svg";
import { useAdminAuth } from "../context/AdminAuthContext";
function AdminHeader() {
    const { isLoggedIn, user, logout } = useAdminAuth();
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
                        <div className="admin_member">
                            <p>{user?.userInfo?.userName || user?.userInfo?.email}</p>
                            <span>관리자</span>
                        </div>
                        <button type="button" onClick={logout}>로그아웃</button>
                    </div>
                )}
            </header>
        </>
    );
}

export default AdminHeader;