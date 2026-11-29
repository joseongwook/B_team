import AdminHeader from './layout/Admin_Header';
import AdminMain from './layout/Admin_Main';
import AdminFooter from './layout/Admin_Footer';
import './assets/styles/admin.common.scss';
function AdminApp() {
    return (
        <div className="AdminApp">
            <AdminHeader />
            <div className="Admin">
                <AdminMain/>
            </div>
            <AdminFooter />
        </div>
    );
}

export default AdminApp