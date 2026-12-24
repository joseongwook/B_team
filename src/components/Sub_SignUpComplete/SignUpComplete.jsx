// [역할] 회원가입을 마친 사용자에게 결과를 안내합니다.
// [흐름] 가입 양식과 분리해 완료 화면만 다시 표시할 수 있습니다.

import userCheck from '../../assets/images/user-check.svg';
import '../styles/signupcomplete.css';
import { useNavigate } from 'react-router';


function SignUpComplete() {

  const navigate = useNavigate();
  return (
    <section className="complete section_wrap">
      <img
        src={userCheck}
        className="complete_icon"
        alt="회원가입 완료"
      />
      <p>회원가입이 완료되었습니다!</p>
      <p>이제 쿠팡에서 더 편리한 쇼핑을 시작해 보세요.</p>

      <div className="btn"
      onClick={() => navigate('/')}>
        <button>쿠팡 홈으로</button>
      </div>
    </section>
  );
}

export default SignUpComplete;