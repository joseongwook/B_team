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
  return (
    <section className="signUp section_wrap">
      <img src={logo} alt="쿠팡 로고" />
      
      <div className='signUp_top'>
        <p>회원정보를 입력해주세요.</p>

          {/* 아이디 입력창 */}
          <div className="input_box">
            <input
              type="text"
              id="user_id"
              name="user_id"
              placeholder="쿠팡 아이디(이메일)"
            />

            <button
              type="button"
              className="clear_btn"
              aria-label="아이디 지우기"
            >
              <i className="fa-solid fa-circle-xmark"></i>
            </button>
          </div>


          {/* 비밀번호 입력창 */}
          <div className="input_box">
            <input
              type="password"
              id="user_pw"
              name="user_pw"
              placeholder="비밀번호"
            />

            <button
              type="button"
              className="pw_btn"
              aria-label="비밀번호 보기"
            >
              <i className="fa-regular fa-eye"></i>
            </button>
          </div>

          {/* 비밀번호 확인 */}
          <div className="input_box">
            <input
              type="password"
              id="user_pw"
              name="user_pw"
              placeholder="비밀번호 확인"
            />

            <button
              type="button"
              className="pw_btn"
              aria-label="비밀번호 보기"
            >
              <i className="fa-regular fa-eye"></i>
            </button>
          </div>

          {/* 이름 */}
          <div className="input_box">
            <input
              type="text"
              id="user_name"
              name="user_name"
              placeholder="이름"
            />
          </div>

          {/* 휴대폰 번호 */}
          <div className="input_box">
            <input
              type="text"
              id="user_phone"
              name="user_phone"
              placeholder="휴대폰 번호"
            />
          </div>
      </div>

      {/* 약관 동의 영역 */}
      <div className="agreement">

        {/* 전체 동의 */}
        <div className="agree_all">
          <label>
            <input type="checkbox" id="agree_all" />
            <span>모두 확인하였으며 동의합니다.</span>
          </label>

          <p>
            전체 동의에는 필수 및 선택 정보에 대한 동의가 포함되어 있으며,
            개별적으로 동의를 선택 하실 수 있습니다.
            선택 항목에 대한 동의를 거부하시는 경우에도
            서비스 이용이 가능합니다.
          </p>
        </div>

        {/* 개별 약관 동의 */}
        <ul className="agree_list">
          {agreements.map((item) => (
            <li
              key={item.id}
              className={item.sub ? 'sub_agree' : ''}
            >
              <label>
                <input
                  type="checkbox"
                  id={`agree_${item.id}`}
                  name={`agree_${item.id}`}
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

        {/* 가입 버튼 */}
        <button type="button" className="join_btn">
          동의하고 가입하기
        </button>

      </div>
      
    </section>
  );
}

export default SignUp;