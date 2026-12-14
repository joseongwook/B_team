// src/components/Sub_OrderPaymentComplete/OrderPaymentComplete.jsx

import { useNavigate } from 'react-router';
import '../styles/orderpaymentcomplete.css';
import rocket from '../../assets/images/order_rocket.svg';

function OrderPaymentComplete() {

  const navigate = useNavigate();

  return (
    <section className="order_complete section_wrap">

      <img src={rocket} alt="주문 완료" />
      <p>주문이 완료되었습니다. 감사합니다!</p>

      <button
        type="button"
        onClick={() => navigate('/sub/mypage')}
      >
        주문 내역 보기
      </button>

      <button
        type="button"
        onClick={() => navigate('/')}
      >
        쿠팡 홈으로 돌아가기
      </button>

    </section>
  );
}

export default OrderPaymentComplete;