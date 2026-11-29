import React from 'react'
import AdminNav from './Admin_Nav'
import AdminLogin from '../components/Admin_Login/Admin_Login'

function Admin_Main() {
    return (
        <>
            <aside>
                <AdminNav/>
            </aside>
            <main>
                <AdminLogin/>
            </main>
        </>
    )
}

export default Admin_Main