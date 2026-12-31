import React, { useState } from "react";
import { useLocation, useNavigate } from 'react-router';
import logo from '../../assets/images/logo.svg';
import '../styles/login.css';
import loginQr from '../../assets/images/login_qr.png';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { loginWithCredentials } from '../../context/jwtAuth';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [help, setHelp] = useState(false);
  const [loginTab, setLoginTab] = useState(1);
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
      const currentAuth = await refreshAuth();
      if (!currentAuth?.isLoggedIn) {
        setErrorMessage('로그인 정보를 확인할 수 없습니다. 다시 로그인해 주세요.');
        return;
      }

      const destination = currentAuth.adminYn
        ? '/admin/dashboard'
        : location.state?.from?.pathname || '/';
      navigate(destination, { replace: true });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || '로그인 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="login section_wrap">

        {/* 공통 영역 : 쿠팡 로고 */}
        <img src={logo} alt="쿠팡 로고" />


        {/* 공통 영역 : 로그인 탭 버튼 */}
        <div className="login_tab">
          <button className={`login_btn ${loginTab === 1 ? 'active' : ''}`} onClick={() => setLoginTab(1)}>이메일<br className="pc_hidden display_show_430"/> 로그인</button>
          <button className={`login_btn ${loginTab === 2 ? 'active' : ''}`} onClick={() => setLoginTab(2)}>휴대폰번호<br className="pc_hidden display_show_430"/> 로그인</button>
          <button className={`login_btn ${loginTab === 3 ? 'active' : ''}`} onClick={() => setLoginTab(3)}>QR코드<br className="pc_hidden display_show_430"/> 로그인</button>
        </div>


        {/* ========================= 
            TAB 1. 이메일 로그인
        ========================= */}

        {loginTab === 1 && (
          <form id="tab1" className="email" onSubmit={handleLogin}>

            {/* 아이디 입력창 */}
            <div className="input_box">
              <input type="email" autoComplete="username" id="user_id" name="id" value={credentials.id} onChange={(event) => setCredentials((current) => ({ ...current, id: event.target.value }))} placeholder="쿠팡 아이디(이메일)를 입력해주세요" required/>

              <button type="button" className="clear_btn" aria-label="아이디 지우기" onClick={() => setCredentials(prev => ({ ...prev, id: "" }))}><i className="fa-solid fa-circle-xmark"></i></button>
            </div>


            {/* 비밀번호 입력창 */}
            <div className="input_box">
              <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" id="user_pw" name="password" value={credentials.password} onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))} placeholder="비밀번호를 입력해주세요" required/>

              <button type="button" className="pw_btn" aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'} aria-pressed={showPassword} onClick={() => setShowPassword(prev => !prev)}>
                <i className={showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}></i>
              </button>
            </div>


            {/* 로그인 옵션 */}
            <div className="login_option">

              <label className="auto_login">
                <input type="checkbox" id="auto_login" checked={remember} onChange={event => setRemember(event.target.checked)} />
                <span>자동 로그인</span>
              </label>

              <button type="button" aria-expanded={help} onClick={() => setHelp(!help)}>로그인 도움말</button>
            </div>


            {/* 로그인 및 회원가입 버튼 */}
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
        )}


        {/* =========================
            TAB 2. 휴대폰번호 로그인
        ========================= */}

        {loginTab === 2 && (
          <div id="tab2" className="phone">
            <p>쿠팡 계정에 등록된 휴대폰번호를 입력해주세요.</p>

            {/* 휴대폰 번호 입력창 */}
            <div className="input_box">
              <input type="tel" id="user_phone" name="user_phone" placeholder="휴대폰 번호"/>

              <button type="button" className="clear_btn" aria-label="휴대폰 번호 지우기">
                <i className="fa-solid fa-circle-xmark"></i>
              </button>
            </div>

            <div className="btn">
              <button>인증번호 발송</button>
              <button>회원가입</button>
            </div>

          </div>
        )}


        {/* =========================
            TAB 3. QR코드 로그인
        ========================= */}

        {loginTab === 3 && (
          <div id="tab3" className="qr">
            <div className="qr_top">

            <div className="qr_L">
              <p>쿠팡 앱을 통해 바로 로그인하려면 다음 단계에 따라 진행해주세요.</p>
              <ol className="display_none_600">
                <li>휴대폰 카메라로 우측 QR코드를 스캔하세요.</li>
                <li>화면에서 아래의 숫자를 선택하면 로그인 됩니다.</li>
              </ol>
              <ol className="pc_hidden display_show_600">
                <li>휴대폰 카메라로 아래 QR코드를 스캔하세요.</li>
                <li>화면에서 아래의 숫자를 선택하면 로그인 됩니다.</li>
              </ol>
              <div className="code">
                <p>29</p>
              </div>
              <p className="qr_notice">
                <span>ⓘ</span>
                최신 버전의 쿠팡 앱에서만 QR로그인이 가능합니다.
              </p>
            </div>

            <div className="qr_R">
              <img src={loginQr} alt="QR 로그인 코드" />

              <p className="qr_time">
                남은 시간 <span>02:59</span>
              </p>
            </div>

            </div>

             {/* 회원가입 버튼 */}
            <div className="btn">
              <button>회원가입</button>
            </div>

          </div>
        )}


        {/* =========================
            공통 영역 : 패스키 로그인
        ========================= */}

        <fieldset>
          <legend>패스키를 쿠팡에 이미 등록했다면</legend>
          <button>패스키 로그인</button>
        </fieldset>


      </section>
    </>
  );
}

export default Login;
