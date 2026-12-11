// src/components/Sub_OrderPaymentComplete/OrderPaymentComplete.jsx
import '../styles/orderpaymentcomplete.scss';
import rocket from '../../assets/images/order_rocket.svg';

function OrderPaymentComplete() {
  return (
    <section className="order_complete section_wrap">
      {/* 주문결제 완료 안내 및 주문 정보 영역 */}
      <img src={rocket} alt='주문 완료' />
      <p>주문이 완료되었습니다. 감사합니다!</p>

      <button type='button'>주문 내역 보기</button>
      <button type='button'>쿠팡 홈으로 돌아가기</button>
    </section>
  );
}

export default OrderPaymentComplete;