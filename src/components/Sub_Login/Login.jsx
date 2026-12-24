// [역할] 고객의 로그인 정보를 입력받습니다.
// [흐름] 인증 결과에 따라 다음 화면으로 이동하거나 오류를 안내합니다.

import React, { useState } from "react";
import { useLocation, useNavigate } from 'react-router';
import logo from '../../assets/images/logo.svg';
import '../styles/login.css';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { loginWithCredentials } from '../../context/jwtAuth';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [help, setHelp] = useState(false);
  const [credentials, setCredentials] = useState({ id: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { refreshAuth } = useCustomerAuth();

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      await loginWithCredentials({ ...credentials, id: credentials.id.trim() }, remember);
      const isLoggedIn = await refreshAuth();
      if (!isLoggedIn) {
        setErrorMessage('로그인 정보를 확인할 수 없습니다. 다시 로그인해 주세요.');
        return;
      }

      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || '로그인 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="login section_wrap">

        {/* [화면] 공통 영역 : 쿠팡 로고 */}
        <img src={logo} alt="쿠팡 로고" />


        <h2>이메일 로그인</h2>
          <form id="tab1" className="email" onSubmit={handleLogin}>

            {/* [화면] 아이디 입력창 */}
            <div className="input_box">
              <input type="email" autoComplete="username" id="user_id" name="id" value={credentials.id} onChange={(event) => setCredentials((current) => ({ ...current, id: event.target.value }))} placeholder="쿠팡 아이디(이메일)를 입력해주세요" required/>

              <button type="button" className="clear_btn" aria-label="아이디 지우기" onClick={() => setCredentials(prev => ({ ...prev, id: "" }))}><i className="fa-solid fa-circle-xmark"></i></button>
            </div>


            {/* [화면] 비밀번호 입력창 */}
            <div className="input_box">
              <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" id="user_pw" name="password" value={credentials.password} onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))} placeholder="비밀번호를 입력해주세요" required/>

              <button type="button" className="pw_btn" aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'} aria-pressed={showPassword} onClick={() => setShowPassword(prev => !prev)}>
                <i className={showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}></i>
              </button>
            </div>


            {/* [화면] 로그인 옵션 */}
            <div className="login_option">

              <label className="auto_login">
                <input type="checkbox" id="auto_login" checked={remember} onChange={event => setRemember(event.target.checked)} />
                <span>자동 로그인</span>
              </label>

              <button type="button" aria-expanded={help} onClick={() => setHelp(!help)}>로그인 도움말</button>
            </div>


            {/* [화면] 로그인 및 회원가입 버튼 */}
            <div className="btn">
              <button type="submit" disabled={loading}>{loading ? '로그인 중...' : '로그인'}</button>
              <button type="button" onClick={() => navigate('/signup')}>회원가입</button>
            </div>
            {errorMessage && <p className="error" role="alert">{errorMessage}</p>}
            {help && <p role="status">
              가입한 이메일과 비밀번호로 로그인해 주세요. 휴대폰 인증, QR, 패스키, 계정 찾기는 아직 지원하지 않습니다.
              자동 로그인은 인증이 만료되거나 로그아웃할 때까지 유지됩니다.
            </p>}
          </form>
      </section>
    </>
  );
}

export default Login;