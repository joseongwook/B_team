import React from 'react'
import {Routes, Route, Outlet} from "react-router";
import AdminNav from './Admin_Nav'
import AdminLogin from '../components/Admin_Login/Admin_Login'
import AdminDashBoard from '../components/Admin_DashBoard/Admin_DashBoard'
import AdminProductList from '../components/Admin_Product/Admin_Product_List'
import AdminProductRegister from '../components/Admin_Product/Admin_Product_Regist'
import AdminProductDetail from '../components/Admin_Product/Admin_Product_Detail'
import AdminMemberList from '../components/Admin_Member/Admin_Member_List'
import AdminMemberDetail from '../components/Admin_Member/Admin_Member_Detail'
import Notfound from "../components/Sub_Notfound/Notfound";
import { useAdminAuth } from "../context/AdminAuthContext";
function Main(){
    const { loading, isLoggedIn } = useAdminAuth();

    if (loading) return <div>세션 확인 중...</div>;
    if (!isLoggedIn) return null;

    return(
        <>
        <aside className='adminAside'>
            <AdminNav/>
        </aside>
        <main className='adminMain'>
            <Outlet />
        </main>
        </>
    );
}

function Admin_Main() {



    return (
        <Routes>
            <Route element={<Main />}>
                <Route path="dashboard" element={<AdminDashBoard/>} />
                <Route path="product-list" element={<AdminProductList/>} />
                <Route path="product-regist" element={<AdminProductRegister/>} />
                <Route path="product-detail" element={<AdminProductDetail/>} />
                <Route path="member-list" element={<AdminMemberList/>} />
                <Route path="member-detail" element={<AdminMemberDetail/>} />
            </Route>
            <Route path="/" element={<AdminLogin/>} />
            <Route path="*" element={<Notfound />} />
        </Routes>
    );
}

export default Admin_Main