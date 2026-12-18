import AdminHeader from './layout/Admin_Header';
import AdminMain from './layout/Admin_Main';
import AdminFooter from './layout/Admin_Footer';
// import { AdminAuthProvider } from './context/AdminAuthContext';
import './assets/styles/admin.common.scss';
function AdminApp() {
    return (
        // <AdminAuthProvider>
            <div className="AdminApp">
                <AdminHeader />
                <div className="Admin">
                    <AdminMain/>
                </div>
                <AdminFooter />
            </div>
        // </AdminAuthProvider>
    );
}

export default AdminApp