// [역할] 관리자 페이지의 공통 틀을 만듭니다.
// [흐름] 로그인 정보를 공유하는 영역 안에 머리말, 본문, 꼬리말을 배치합니다.

import AdminHeader from './layout/Admin_Header';
import AdminMain from './layout/Admin_Main';
import AdminFooter from './layout/Admin_Footer';
import { AdminAuthProvider } from './context/AdminAuthContext';
import './assets/styles/admin.common.scss';
function AdminApp() {
    return (
        <AdminAuthProvider>
            <div className="AdminApp">
                <AdminHeader />
                <div className="Admin">
                    <AdminMain/>
                </div>
                <AdminFooter />
            </div>
        </AdminAuthProvider>
    );
}

export default AdminApp