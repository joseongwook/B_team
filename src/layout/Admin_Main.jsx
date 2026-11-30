import React from 'react'
import AdminNav from './Admin_Nav'
import AdminLogin from '../components/Admin_Login/Admin_Login'
// import AdminDashBoard from "../components/Admin_DashBoard/Admin_DashBoard";
function Admin_Main() {
    return (
        <>
            <aside>
                <AdminNav/>
            </aside>
            <main>
                <AdminLogin/>
                {/*<AdminDashBoard/>*/}
            </main>
        </>
    )
}

export default Admin_Main