// [역할] 바로 구매와 장바구니 주문을 같은 모의 결제 양식으로 보여 줍니다.
// [흐름] 결제 직전에 가격과 재고를 다시 조회합니다. 실제 주문이나 청구는 생성하지 않습니다.

import { canPurchase, matchesCartItem, orderTotals } from '../Common/order';
import apiClient from '../../apiClient';
import { useEffect, useRef, useState } from 'react';
import '../styles/order.css';
import { imageUrl, useShopData } from '../Common/shopData';
import DeliveryDate from '../Common/DeliveryDate';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import Add from './OrderPayment_add';


function OrderPayment() {
  const { productId, optionId, quantity } = useParams();
  const { state } = useLocation();
  const selected = Array.isArray(state?.products) ? state.products : [];
  const path = productId ? '/api/product/detail/' + encodeURIComponent(productId)
    : selected?.length ? '/api/cart/getCart' : null;
  const { data, error, retry } = useShopData(path);
  if (!path) return <p>주문할 상품이 없습니다. <Link to="/sub/cart">장바구니로 이동</Link></p>;
  if (error) return <p role="alert">{error} <button type="button" onClick={retry}>다시 시도</button></p>;
  if (!data) return <p role="status">주문 상품을 확인하고 있습니다.</p>;

  if (!productId) {
    const rows = new Map(Array.isArray(data) ? data.map(item => [item.id, item]) : []);
    const products = selected.map(item => rows.get(item?.id));
    // [검증] 같은 행이 두 번 넘어왔거나 상품 정보가 달라지면 결제를 중단합니다.
    const changed = new Set(products).size !== selected.length ||
      products.some((item, i) => !matchesCartItem(item, selected[i]));
    if (changed) return <p role="alert">장바구니 상품이나 재고가 변경되었습니다. <Link to="/sub/cart">장바구니 확인</Link></p>;
    return <OrderForm products={products} path={path} />;
  }
  const option = data.options?.find(item => String(item.id) === optionId);
  const count = Number(quantity);
  const delta = Number(option?.delta ?? 0);
  const price = Number(data.price) + delta;
  if (!option || data.price == null || !canPurchase({
    available: Number(data.saleStatus) === 2, quantity: count, stock: option.stock, price,
  })) {
    return (
      <p role="alert">
        선택한 옵션이나 수량을 주문할 수 없습니다.{' '}
        <Link to={`/sub/productDetail/${data.id}`}>상품 다시 선택하기</Link>
      </p>
    );
  }
  const product = {
    id: data.id,
    name: data.name,
    image: imageUrl(data.image),
    optionId: option.id,
    optionName: option.name,
    quantity: count,
    price,
    originalPrice: Number(data.originalPrice) + delta,
  };
  return <OrderForm key={[productId, optionId, quantity].join("-")} products={[product]} path={path} directPurchase />;
}

function OrderForm({ products, path, directPurchase = false }) {
  const [checking, setChecking] = useState(false);
  const [notice, setNotice] = useState('');
  const [term, setTerm] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const saveAddress = address => {
    setAddresses(prev => [...prev, address]);
    setAddressTab(addresses.length);
    setShowModal(false);
  };
  const navigate = useNavigate();
  const { total, discount } = orderTotals(products);
  const pending = useRef(null);
  useEffect(() => () => pending.current?.abort(), []);

  const [payment, setPayment] = useState('money');
  const [otherPayment, setOtherPayment] = useState('transfer');

  const [showModal, setShowModal] = useState(false);

  // [설명] 선택된 배송지 관리
  const [addressTab, setAddressTab] = useState('home');

  // [설명] 배송지 데이터
  const addressData = {
    home: {
      address: '서울특별시 마포구 하늘빛로 24, 해온아파트 103동 802호',
      phone: '010-0000-1234',
      request: '공동현관 비밀번호 0000입니다!',
      isDefault: true
    },

    company: {
      address: '서울특별시 강남구 별빛로 128, 드림타워 7층',
      phone: '010-0000-5678',
      request: '7층 안내 데스크에 맡겨주세요!',
      isDefault: false
    }
  };

  // [설명] 현재 선택된 배송지
  const currentAddress = addressData[addressTab] || addresses[addressTab];
  const completeOrder = async () => {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setChecking(true);
    setNotice('');
    try {
      const { data } = await apiClient.get(path, { signal: controller.signal });
      if (controller.signal.aborted) return;
      const changed = products.some(item => {
        if (directPurchase) {
          const option = data.options.find(row => row.id === item.optionId);
          return !option || data.price == null || !canPurchase({
            available: Number(data.saleStatus) === 2, quantity: item.quantity,
            stock: option.stock, price: item.price,
          }) || Number(data.price) + Number(option.delta ?? 0) !== item.price;
        }
        return !matchesCartItem(data.find(row => row.id === item.id), item);
      });
      if (changed) {
        setNotice('가격이나 재고가 변경되었습니다. 새로고침 후 주문 내용을 확인해 주세요.');
        return;
      }
      navigate('/sub/order_payment_complete', { replace: true, state: { products, total, directPurchase } });
    } catch {
      if (!controller.signal.aborted) setNotice('상품 정보를 확인하지 못했습니다. 다시 시도해 주세요.');
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setChecking(false);
    }
  };



  return (
    <main>
    <section className="order section_wrap">
      {/* [화면] 주문결제 입력 및 요약 영역 */}
      <h2>주문 / 결제</h2>
      <p>결제 화면입니다. 실제 주문, 청구 및 배송은 진행되지 않습니다.</p>
      <div className="order_inner">
        <article className="order_L">
          
          <div className="address_top" style={{flexWrap: "wrap"}}>
            <h3>배송지</h3>

            {/* [화면] 집 */}
            <button type="button" className={addressTab === 'home' ? 'active' : ''} onClick={() => setAddressTab('home')} aria-pressed={addressTab === 'home'}>집</button>

            {/* [화면] 회사 */}
            <button type="button" className={addressTab === 'company' ? 'active' : ''} onClick={() => setAddressTab('company')} aria-pressed={addressTab === 'company'}>회사</button>

            {addresses.map((item, i) => (
              <button type="button" key={i} className={addressTab === i ? 'active' : ''}
                aria-pressed={addressTab === i} onClick={() => setAddressTab(i)}>{item.label}</button>
            ))}
            {/* [화면] 배송지 추가 */}
            <button type="button" onClick={() => setShowModal(true)} aria-label="배송지 추가">
              <i className="fa-solid fa-plus"></i>
            </button>
          </div>

          {/* [화면] 배송지 추가 모달 */}
          {showModal && (
            <div className="modal">
              <div className="modal_inner">
                <Add onSave={saveAddress} />
                <button type="button" onClick={() => setShowModal(false)} className="close_btn" aria-label="배송지 추가 창 닫기">
                  <i className="fa-solid fa-xmark"></i>
                </button>

              </div>
            </div>
          )}

          <div className="address_bottom">

            <div className="badge">

              {/* [화면] 기본 배송지일 때만 표시 */}
              {currentAddress.isDefault && (
                <p>기본 배송지</p>
              )}

              <p>로켓 가능</p>
              <p>와우 가능</p>

            </div>

            <div className="address">

              {/* [화면] 주소 */}
              <p>{currentAddress.address}</p>

              {/* [화면] 전화번호 */}
              <p>{currentAddress.phone}</p>

              {/* [화면] 배송 요청사항 */}
              <p>
                <strong>배송 요청사항 : </strong>
                {currentAddress.request}
              </p>

            </div>

          </div>
          {/* [화면] 배송 정보 영역 */}
          <div className="delivery">

            {/* [화면] 배송 날짜 선택 컴포넌트 */}
            <DeliveryDate />

            {/* [화면] 상품 목록 */}
            <div className="order_list">
              {products.map((product) => (
                <div className="order_item" key={product.id}>

                  {/* [화면] 상품 이미지 */}
                  <img className="order_img" src={product.image} alt={product.name}/>

                  {/* [화면] 상품 정보 */}
                  <div className="order_info">
                    <p className="order_name">
                      {product.name}
                      {product.optionName && ` · ${product.optionName}`}
                    </p>

                    <p className="order_quantity">수량 {product.quantity}개 · {(product.price * product.quantity).toLocaleString('ko-KR')}원</p>
                  </div>

                </div>
              ))}
            </div>

          </div>
            
        <div className="payment">
      <h3>결제 수단</h3>

        {/* 
            01. 결제 수단 선택
        ====================================== */}

        <div className="payment_option">
          <input type="radio" id="money" name="payment" checked={payment === 'money'} onChange={() => setPayment('money')}/>
          <label htmlFor="money">쿠페이 머니 : 0원</label>

          <input type="radio" id="card" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')}/>
          <label htmlFor="card">신용/체크카드</label>

          <input type="radio" id="other" name="payment" checked={payment === 'other'} onChange={() => setPayment('other')}/>
          <label htmlFor="other">다른 결제 수단</label>
        </div>


        {/* [화면] 쿠페이 머니 */}

        {payment === 'money' && (
          <div className="money_payment">
            <p>ㆍ잔액이 부족할 경우, 결제 진행 시에 충전됩니다.</p>
            <p>ㆍ쿠페이 머니 충전 계좌는 마이쿠팡 - 결제수단/쿠페이 관리에서 변경 가능합니다.</p>
          </div>
        )}


        {/* [화면] 신용/체크카드 */}

        {payment === 'card' && (
          <div className="card_payment">
            <select defaultValue="1" name="card">
              <option value="1">신한카드/123456****0000</option>
              <option value="2">다른 카드 추가</option>
            </select>

            <select defaultValue="1" name="installment">
              <option value="1">일시불</option>
              <option value="2">1개월</option>
            </select>
          </div>
        )}


        {/* [화면] 다른 결제 수단 */}

        {payment === 'other' && (
          <div className="other_payment_wrap">

            {/* [화면] 세부 결제 수단 선택 */}

            <div className="other_payment_option">
              <input type="radio" id="transfer" name="other_payment" checked={otherPayment === 'transfer'} onChange={() => setOtherPayment('transfer')}/>
              <label htmlFor="transfer">계좌이체</label>

              <input type="radio" id="corporate" name="other_payment" checked={otherPayment === 'corporate'} onChange={() => setOtherPayment('corporate')}/>
              <label htmlFor="corporate">법인카드</label>

              <input type="radio" id="mobile" name="other_payment" checked={otherPayment === 'mobile'} onChange={() => setOtherPayment('mobile')}/>
              <label htmlFor="mobile">휴대폰</label>

              <input type="radio" id="virtual" name="other_payment" checked={otherPayment === 'virtual'} onChange={() => setOtherPayment('virtual')}/>
              <label htmlFor="virtual">무통장입금(가상계좌)</label>
            </div>


            {/* [화면] 04-1. 계좌이체 */}

            {otherPayment === 'transfer' && (
              <div className="other_payment">
                <select name="bank" defaultValue="">
                  <option value="" disabled>선택</option>
                  <option value="shinhan">신한은행</option>
                  <option value="kb">국민은행</option>
                  <option value="woori">우리은행</option>
                  <option value="hana">하나은행</option>
                  <option value="nh">농협은행</option>
                  <option value="kakao">카카오뱅크</option>
                </select>
              </div>
            )}


            {/* [화면] 04-2. 법인카드 */}

            {otherPayment === 'corporate' && (
              <div className="corporate_card">
                <select name="corporate_card" defaultValue="">
                  <option value="" disabled>카드사 선택</option>
                  <option value="shinhan">신한카드</option>
                  <option value="kb">KB국민카드</option>
                  <option value="samsung">삼성카드</option>
                  <option value="hyundai">현대카드</option>
                  <option value="lotte">롯데카드</option>
                  <option value="woori">우리카드</option>
                  <option value="hana">하나카드</option>
                  <option value="bc">BC카드</option>
                  <option value="nh">NH농협카드</option>
                </select>

                <select name="corporate_installment" defaultValue="0">
                  <option value="0">일시불</option>
                </select>

                <p>· 법인카드는 카드사 정책에 따라 일시불 결제만 가능합니다.</p>
              </div>
            )}


            {/* [화면] 04-3. 휴대폰 결제 */}

            {otherPayment === 'mobile' && (
              <div className="mobile_payment">
                <select name="telecom" defaultValue="">
                  <option value="" disabled>통신사 선택</option>
                  <option value="skt">SKT</option>
                  <option value="kt">KT</option>
                  <option value="lgu">LG U+</option>
                  <option value="skt_mvno">SKT 알뜰폰</option>
                  <option value="kt_mvno">KT 알뜰폰</option>
                  <option value="lgu_mvno">LG U+ 알뜰폰</option>
                </select>

                <input type="tel" name="mobile_number" placeholder="휴대폰 번호 입력" maxLength={11}/>

                <p>· 휴대폰 결제 금액은 다음 달 통신요금에 합산 청구됩니다.</p>
                <p>· 통신사별 결제 한도에 따라 이용이 제한될 수 있습니다.</p>
              </div>
            )}


            {/* [화면] 04-4. 무통장입금 */}

            {otherPayment === 'virtual' && (
              <div className="virtual_payment">
                <select name="virtual_bank" defaultValue="">
                  <option value="" disabled>입금 은행 선택</option>
                  <option value="shinhan">신한은행</option>
                  <option value="kb">국민은행</option>
                  <option value="woori">우리은행</option>
                  <option value="hana">하나은행</option>
                  <option value="nh">농협은행</option>
                  <option value="ibk">기업은행</option>
                </select>

                <input type="text" name="depositor" placeholder="입금자명 입력"/>

                <p>현금으로 결제한 모든 금액은 우리은행과 채무지급보증계약을 체결하여 고객님의 안전거래를 보장하고 있습니다.</p>
                <p>· 입금완료 후 상품 품절로 인해 자동 취소 된 상품은 환불 처리해 드립니다.</p>
                <p>· 무통장입금 결제는 부분취소가 불가능합니다. 전체 주문을 취소하고 다시 주문해주세요.</p>
                <p>· 은행 이체 수수료가 발생될 수 있습니다. 입금 시 수수료를 확인해주세요.</p>

                <div className="cash_receipt">
                  <input type="checkbox" id="cash_receipt" />
                  <label htmlFor="cash_receipt">현금영수증 신청</label>
                </div>
              </div>
            )}

          </div>
        )}


        {/* [화면] 기본 결제 수단 설정 */}

        <div className="default_payment">
          <input type="checkbox" id="default_card" />
          <label htmlFor="default_card">기본 결제 수단으로 사용</label>
        </div>

      </div>
        </article>
        <article className="order_R">
          <div className="price_inner">

          <h3>최종 결제 금액</h3>

          {/* [화면] 총 선택 상품 금액 */}
          <div className="price_row">
            <span>총 상품 가격</span>
            <strong>{(total + discount).toLocaleString('ko-KR')}원</strong>
          </div>

          {/* [화면] 할인 금액 */}
          <div className="discount_area">

            <div className="price_row total_discount">
              <span>총 할인 금액</span>
              <strong>- {discount.toLocaleString('ko-KR')}원</strong>
            </div>

            <div className="price_row sub_discount">
              <span>쿠팡 할인</span>
              <span>- {discount.toLocaleString('ko-KR')}원</span>
            </div>

            <div className="price_row sub_discount">
              <span>쿠폰 할인</span>
              <span>- 0원</span>
            </div>

          </div>

          {/* [화면] 배송비 */}
          <div className="price_row delivery_price">
            <span>배송비</span>
            <strong>+ 0원</strong>
          </div>

          {/* [화면] 최종 주문 금액 */}
          <div className="price_row total_price">
            <span>총 주문 금액</span>
            <strong>{total.toLocaleString('ko-KR')}원</strong>
          </div>

        </div>

        {/* [화면] 약관 동의 */}
        <section className="agree">

          {[
            ['구매 조건 확인 및 결제 대행 서비스 약관 동의', '상품명, 옵션, 수량과 금액을 확인해 주세요. 결제로 실제 청구나 배송은 진행되지 않습니다.'],
            ['쿠팡풀필먼트서비스(유)의 개인정보 제3자 제공 동의', '이 주문의 배송지는 물류 업체에 전달되지 않습니다.'],
            ['개인정보 제3자 제공 동의', '결제 과정에서 결제사나 판매자에게 배송지 및 연락처를 전송하지 않습니다.'],
            ['개인정보 수집 및 이용 안내', '추가한 배송지와 연락처는 현재 주문 화면에만 표시되며 화면을 벗어나면 사라집니다.']
          ].map(([title, body], index) => (
            <div key={title}>
              <div className="agree_row">
                <p>{title}</p>
                <button type="button" aria-expanded={term === index} onClick={() => setTerm(term === index ? null : index)}>
                  {term === index ? '닫기' : '보기'}
                </button>
              </div>
              {term === index && <p>{body}</p>}
            </div>
          ))}
          <p className="agree_notice">
            오픈마켓 상품의 경우, 쿠팡(주)는 통신판매중개자로서
            상품 정보 및 거래에 대한 책임을 지지 않습니다.
          </p>

        </section>

        <p className="agree_final">
          위 주문 내용을 확인하였으며, 회원 본인은 개인 정보 이용 및
          제공(해외 직구의 경우 국외제공) 및 결제에 동의합니다.
        </p>
        

        {/* [화면] 주문하기 버튼 */}
        {notice && <p role="alert">{notice}</p>}
        <button type="button" className="order_btn" disabled={checking} onClick={completeOrder}>
          {checking ? '확인 중…' : '결제하기'}
        </button>
        </article>
      </div>
    </section>
    </main>
  );
}

export default OrderPayment;
