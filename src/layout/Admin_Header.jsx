import React from 'react';
import Logo from "../assets/images/logo.svg";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import {faBell} from '@fortawesome/free-solid-svg-icons';
// import { useAdminAuth } from "../context/AdminAuthContext";
function AdminHeader() {
    // const { isLoggedIn, user } = useAdminAuth();
    // console.log(user);
    return (
        <>
            <header className="admin_header">
                <div className="logo">
                    <h1>
                        <img src={Logo} alt="Logo"/>
                    </h1>
                </div>
                {/*{isLoggedIn && <div className="admin_member_info">*/}
                {/*    <div className="bell"><FontAwesomeIcon icon={faBell}/><span className="bellNum">13</span></div>*/}
                {/*    <div className="AD"><span className="char">김</span></div>*/}
                {/*    <div className="admin_member">*/}
                {/*        <p>김민섭</p>*/}
                {/*        <span>관리자</span>*/}
                {/*    </div>*/}
                {/*</div>}*/}
            </header>
        </>
    );
}

export default AdminHeader;