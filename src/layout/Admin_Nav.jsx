// [역할] 관리자 기능으로 이동하는 메뉴를 표시합니다.
// [흐름] 메뉴에 지정한 주소는 Admin_Main의 경로와 맞아야 합니다.

import React from 'react';
import { Link, useLocation } from 'react-router';

const menuItems = [
    { number: '01', label: '대시보드', path: '/admin/dashboard', section: 'dashboard' },
    { number: '02', label: '상품관리', path: '/admin/product-list', section: 'product' },
    { number: '03', label: '회원관리', path: '/admin/member-list', section: 'member' },
];

function AdminNav() {
    const { pathname } = useLocation();

    const activeSection = pathname.startsWith('/admin/product')
        ? 'product'
        : pathname.startsWith('/admin/member')
            ? 'member'
            : 'dashboard';

    return (
        <nav className="admin_nav">
            <h2 className="admin_nav_title">관리자 메뉴</h2>
            <ul className="admin_nav_list">
                {menuItems.map((item) => (
                    <li key={item.section}>
                        <Link
                            to={item.path}
                            className={`admin_nav_link${activeSection === item.section ? ' is-active' : ''}`}
                        >
                            <span className="admin_nav_number">{item.number}</span>
                            <span>{item.label}</span>
                            <span className="admin_nav_arrow">›</span>
                        </Link>
                    </li>
                ))}
            </ul>
            <Link to="/admin/product-regist" className="admin_nav_quick">
                <span className="admin_nav_quick_icon">+</span>
                <span>
                    <strong>상품 등록</strong>
                    <small>새 상품을 등록합니다</small>
                </span>
            </Link>
        </nav>
    );
}

export default AdminNav;
