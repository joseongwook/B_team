// src/components/Sub_OrderPaymentComplete/OrderPaymentComplete.jsx

import { Link, useLocation, useNavigate } from 'react-router';
import '../styles/orderpaymentcomplete.css';
import rocket from '../../assets/images/order_rocket.svg';

function OrderPaymentComplete() {

  const navigate = useNavigate();
  const { state } = useLocation();
  if (!state?.products?.length) {
    return <p>완료된 결제 정보가 없습니다. <Link to="/">홈으로 이동</Link></p>;
  }

  return (
    <section className="order_complete section_wrap">

      <img src={rocket} alt="주문 완료" />
      <p>결제가 완료되었습니다.</p>
      {state.products.map(item => (
        <div key={item.id}>
          {item.name}{item.optionName && ` · ${item.optionName}`} · {item.quantity}개
        </div>
      ))}
      <strong>결제 금액 {state.total.toLocaleString('ko-KR')}원</strong>

      <button
        type="button"
        onClick={() => navigate(state.directPurchase ? `/sub/productDetail/${state.products[0].id}` : '/sub/cart')}
      >
        {state.directPurchase ? '상품 다시 보기' : '장바구니로 돌아가기'}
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
