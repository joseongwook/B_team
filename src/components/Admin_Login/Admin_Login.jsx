import React from 'react';
import "../styles/admin_login.scss";
function AdminLogin() {
    return (
        <>
            <div className="LoginTitle">
                <h2>관리자페이지 - 로그인</h2>
            </div>
            <div className="LoginInner">
                <div className="input_box">
                    <input type="text" placeholder="ID를 입력하세요." className="login_txt"/>
                </div>
                <div className="input_box">
                    <input type="text" placeholder="PASSWORD를 입력하세요." className="login_txt"/>
                </div>
                <p className="error"> 아이디 또는 비밀번호를 확인해 주세요.</p>
                <button className="">로그인</button>
                <div>
                    <p>관리자 권한이 부여된 계정만 이용할 수 있습니다.</p>
                    <p>계정 관련 문의는 시스템 관리자에게 문의해 주세요.</p>
                </div>
            </div>
        </>
    );
}

export default AdminLogin;