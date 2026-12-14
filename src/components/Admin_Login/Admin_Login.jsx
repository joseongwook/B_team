import React, { useState,useRef } from 'react';
import "../styles/admin_login.scss";
function AdminLogin() {
    const [login, setLogin] = useState({
        id: '',
        password: '',
    });
    const inputFocus = useRef(null);
    const pwFocus = useRef(null);
    const [loading, setLoading] = useState(false);
    const [showBlank, setShowBlank] = useState(false);
    const [showError, setShowError] = useState(false);
    const loginInput = (e) => {
        const updatedLogin = {
            ...login,
            [e.target.name]: e.target.value,
        };
        setLogin(updatedLogin);
        setShowBlank(false);
        setShowError(false);
    }
    const LoginProcess = async () => {
        if (!login.id.trim()){
            inputFocus.current.focus();
            setShowBlank(true);
            return;
        }
        if(!login.password.trim()) {
            pwFocus.current.focus();
            setShowBlank(true);
            return;
        }
        setShowBlank(false);
        setShowError(false);
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: login.id.trim(),
                    password: login.password,
                }),
            });
            if (!response.ok) {
                throw new Error('로그인 요청에 실패했습니다.');
            }
            const data = await response.json();
            if(data[0].result === 'TRUE'){
                alert('로그인성공');
            }else{
                setShowError(true);
            }
        } catch (err) {
            setShowError(true);
        } finally {
            setLogin({
                id: '',
                password: '',
            });
            inputFocus.current.focus();
            setLoading(false);
        }
    }
    return (
        <main className="Login">
            <div className="LoginTitle">
                <h2>관리자페이지 - 로그인</h2>
            </div>
            <div className="LoginInner">
                <div className="input_box">
                    <input type="text" placeholder="ID를 입력하세요.(E-Mail주소)" name="id" value={login.id} onChange={loginInput} className="login_txt" ref={inputFocus}/>
                </div>
                <div className="input_box">
                    <input type="password" placeholder="PASSWORD를 입력하세요." value={login.password} name="password" onChange={loginInput} className="login_txt" ref={pwFocus}/>
                </div>
                {showBlank && <p className="blank">아이디 또는 비밀번호를 입력해 주세요.</p>}
                {showError && <p className="error">아이디 또는 비밀번호를 확인해 주세요.</p>}
                {loading && <p>로딩 중...</p>}
                <button className="login_btn" onClick={LoginProcess} disabled={loading}>로그인</button>
                <div className="login_info">
                    <p>관리자 권한이 부여된 계정만 이용할 수 있습니다.</p>
                    <p>계정 관련 문의는 시스템 관리자에게 문의해 주세요.</p>
                </div>
            </div>
        </main>
    );
}

export default AdminLogin;