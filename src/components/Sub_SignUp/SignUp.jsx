import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import apiClient from '../../apiClient';

// src/components/Sub_SignUp/SignUp.jsx
import logo from '../../assets/images/logo.svg';
import '../styles/signup.css';

const agreements = [
  { id: 1, text: '[필수] 만 14세 이상입니다.' },
  { id: 2, text: '[필수] 쿠팡 이용약관 동의' },
  { id: 3, text: '[필수] 전자금융거래 이용약관 동의' },
  { id: 4, text: '[필수] 개인정보 제3자 제공동의' },
  { id: 5, text: '[선택] 마케팅 목적의 개인정보 수집 및 이용동의' },
  { id: 6, text: '[선택] 광고성 정보 수신 동의' },
  { id: 7, text: '[선택] 이메일 수신 동의', sub: true },
  { id: 8, text: '[선택] SMS, SNS (카카오톡) 수신 동의', sub: true },
  { id: 9, text: '[선택] 앱 푸시 수신 동의', sub: true },
  { id: 10, text: '[선택] 야간 광고성 앱푸시 수신 동의 (밤 9시 ~ 익일 오전 8시)' }
];

function SignUp() {

  // 페이지 이동
  const navigate = useNavigate();

  // 회원가입 입력 정보
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    user_name: '',
    tel_no: ''
  });

  // 에러 및 성공 메시지
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 비밀번호 표시 여부
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 동의한 약관 ID 저장
  const [checkedAgreements, setCheckedAgreements] = useState([]);

  // 회원가입 요청 진행 여부
  const [isSubmitting, setIsSubmitting] = useState(false);


  // ========================================
  // 입력값 변경
  // ========================================

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

    setError('');
    setSuccess('');
  };


  // 이메일 입력값 삭제
  const handleClearEmail = () => {
    setForm(prev => ({
      ...prev,
      email: ''
    }));

    setError('');
  };


  // ========================================
  // 약관 동의
  // ========================================

  // 전체 동의 여부
  const isAllChecked =
    agreements.every(item =>
      checkedAgreements.includes(item.id)
    );

  // 전체 동의 선택 및 해제
  const handleAllAgree = (e) => {
    if (e.target.checked) {
      setCheckedAgreements(
        agreements.map(item => item.id)
      );
    } else {
      setCheckedAgreements([]);
    }

    setError('');
  };

  // 개별 약관 선택 및 해제
  const handleAgree = (id) => {
    setCheckedAgreements(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );

    setError('');
  };


  // ========================================
  // 회원가입 처리
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setError('');
    setSuccess('');

    // 이메일 확인
    if (!form.email.trim()) {
      setError('이메일을 입력해주세요.');
      return;
    }

    // 이메일 형식 확인
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      setError('올바른 이메일 형식을 입력해주세요.');
      return;
    }

    // 비밀번호 확인
    if (form.password.length < 4) {
      setError('비밀번호는 네 자 이상이어야 합니다.');
      return;
    }

    // 비밀번호 일치 여부 확인
    if (form.password !== form.confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    // 이름 확인
    if (!form.user_name.trim()) {
      setError('이름을 입력해주세요.');
      return;
    }

    // 휴대폰 번호 확인
    if (!form.tel_no.trim()) {
      setError('휴대폰 번호를 입력해주세요.');
      return;
    }

    // 필수 약관 동의 여부 확인
    const requiredAgreements = [1, 2, 3, 4];

    const isRequiredChecked = requiredAgreements.every(
      id => checkedAgreements.includes(id)
    );

    if (!isRequiredChecked) {
      setError('필수 약관에 모두 동의해주세요.');
      return;
    }


    // 회원가입 API 요청
    try {

      setIsSubmitting(true);

      await apiClient.post('/api/member/join', {
        email: form.email.trim(),
        user_name: form.user_name.trim(),
        password: form.password,
        tel_no: form.tel_no.trim()
      });

      // 회원가입 성공
      alert('회원가입이 완료되었습니다!');

      // 입력값 초기화
      setForm({
        email: '',
        password: '',
        confirmPassword: '',
        user_name: '',
        tel_no: ''
      });

      // 약관 동의 초기화
      setCheckedAgreements([]);

      navigate('/signupcomplete');

    } catch (err) {

      // 오류 상태 확인
      console.error('회원가입 실패:', err.response?.status);

      // 오류 메시지 출력
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        '회원가입에 실패했습니다.'
      );

    } finally {

      setIsSubmitting(false);

    }
  };


  return (
    <section className="signUp section_wrap">

      <img src={logo} alt="쿠팡 로고" />

      <div className="signUp_top">

        <p>회원정보를 입력해주세요.</p>


        {/* 아이디 입력창 */}
        <div className="input_box">

          <input
            type="email"
            id="user_id"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="쿠팡 아이디(이메일)"
            autoComplete="email"
          />

          <button
            type="button"
            className="clear_btn"
            aria-label="아이디 지우기"
            onClick={handleClearEmail}
          >
            <i className="fa-solid fa-circle-xmark"></i>
          </button>

        </div>


        {/* 비밀번호 입력창 */}
        <div className="input_box">

          <input
            type={showPassword ? 'text' : 'password'}
            id="user_pw"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="비밀번호"
            autoComplete="new-password"
          />

          <button
            type="button"
            className="pw_btn"
            aria-label={
              showPassword
                ? '비밀번호 숨기기'
                : '비밀번호 보기'
            }
            onClick={() => setShowPassword(prev => !prev)}
          >
            <i className={
              showPassword
                ? 'fa-regular fa-eye-slash'
                : 'fa-regular fa-eye'
            }></i>
          </button>

        </div>


        {/* 비밀번호 확인 */}
        <div className="input_box">

          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirm_password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="비밀번호 확인"
            autoComplete="new-password"
          />

          <button
            type="button"
            className="pw_btn"
            aria-label={
              showConfirmPassword
                ? '비밀번호 숨기기'
                : '비밀번호 보기'
            }
            onClick={() =>
              setShowConfirmPassword(prev => !prev)
            }
          >
            <i className={
              showConfirmPassword
                ? 'fa-regular fa-eye-slash'
                : 'fa-regular fa-eye'
            }></i>
          </button>

        </div>


        {/* 이름 */}
        <div className="input_box">

          <input
            type="text"
            id="user_name"
            name="user_name"
            value={form.user_name}
            onChange={handleChange}
            placeholder="이름"
            autoComplete="name"
          />

        </div>


        {/* 휴대폰 번호 */}
        <div className="input_box">

          <input
            type="tel"
            id="user_phone"
            name="tel_no"
            value={form.tel_no}
            onChange={handleChange}
            placeholder="휴대폰 번호"
            autoComplete="tel"
          />

        </div>

      </div>


      {/* 약관 동의 영역 */}
      <div className="agreement">


        {/* 전체 동의 */}
        <div className="agree_all">

          <label>

            <input
              type="checkbox"
              id="agree_all"
              checked={isAllChecked}
              onChange={handleAllAgree}
            />

            <span>모두 확인하였으며 동의합니다.</span>

          </label>

          <p>
            전체 동의에는 필수 및 선택 정보에 대한 동의가 포함되어 있으며,
            개별적으로 동의를 선택하실 수 있습니다.
            선택 항목에 대한 동의를 거부하시는 경우에도
            서비스 이용이 가능합니다.
          </p>

        </div>


        {/* 개별 약관 동의 */}
        <ul className="agree_list">

          {agreements.map(item => (

            <li
              key={item.id}
              className={item.sub ? 'sub_agree' : ''}
            >

              <label>

                <input
                  type="checkbox"
                  id={`agree_${item.id}`}
                  name={`agree_${item.id}`}
                  checked={checkedAgreements.includes(item.id)}
                  onChange={() => handleAgree(item.id)}
                />

                <span>{item.text}</span>

              </label>

            </li>

          ))}

        </ul>


        {/* 개인정보 안내 */}
        <p className="privacy_notice">
          개인정보 수집 및 이용 안내를 확인해주세요.
        </p>


        {/* 에러 메시지 */}
        {error && (
          <p className="signup_error" role="alert">
            {error}
          </p>
        )}


        {/* 성공 메시지 */}
        {success && (
          <p className="signup_success" role="status">
            {success}
          </p>
        )}


        {/* 가입 버튼 */}
        <button
          type="button"
          className="join_btn"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? '가입 처리 중...'
            : '동의하고 가입하기'}
        </button>

      </div>

    </section>
  );
}

export default SignUp;