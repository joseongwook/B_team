import React from 'react'
import {Routes, Route} from "react-router";
import AdminNav from './Admin_Nav'
import AdminLogin from '../components/Admin_Login/Admin_Login'
import AdminDashBoard from '../components/Admin_DashBoard/Admin_DashBoard'
import AdminProductList from '../components/Admin_Product_List/Admin_Product_List'
import AdminProductRegist from '../components/Admin_Product_List/Admin_Product_Regist'
import Notfound from "../components/Sub_Notfound/Notfound";

function Admin_Main() {
    return (
        <>
            <aside className='adminAside'>
                <AdminNav/>
            </aside>
            <main className='adminMain'>
                <Routes>
                    <Route path="/login" element={<AdminLogin/>} />
                    <Route path="/dashboard" element={<AdminDashBoard/>} />
                    <Route path="/product-list" element={<AdminProductList/>} />
                    <Route path="/product-regist" element={<AdminProductRegist/>} />
                    <Route path="*" element={<Notfound />} />
                </Routes>
            </main>
        </>
    )
}

export default Admin_Main