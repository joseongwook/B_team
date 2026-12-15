// src/components/Sub_OrderPayment/OrderPayment.jsx
import { useState } from 'react';
import '../styles/order.css';
import product1 from '../../assets/images/product1.png';
import product2 from '../../assets/images/product2.png';
import DeliveryDate from '../Common/DeliveryDate';
import { useNavigate } from 'react-router';
import Add from './OrderPayment_add';
import axios from 'axios';


function OrderPayment() {

  const [payment, setPayment] = useState('money');
  const [otherPayment, setOtherPayment] = useState('transfer');

  const [showModal, setShowModal] = useState(false);

  // 선택된 배송지 관리
  const [addressTab, setAddressTab] = useState('home');

  // 배송지 데이터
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

  // 현재 선택된 배송지
  const currentAddress = addressData[addressTab];


    // 01. 상품 데이터
    // ======================================
  
    const products = [
      {
        id: 1,
        image: product1,
        name: '네이처메이드 기저귀 공용 팬티형 (단계별 선택), 4팩',
        quantity: 1
      },
      {
        id: 2,
        image: product2,
        name: '시그니처 그린 아기물티슈 캡형 20팩',
        quantity: 1
      }
    ];

    const navigate = useNavigate();

  return (
    <main>
    <section className="order section_wrap">
      {/* 주문결제 입력 및 요약 영역 */}
      <h2>주문 / 결제</h2>
      <div className="order_inner">
        <article className="order_L">
          
          <div className="address_top">
            <h3>배송지</h3>

            {/* 집 */}
            <button
              type="button"
              className={addressTab === 'home' ? 'active' : ''}
              onClick={() => setAddressTab('home')}
              aria-pressed={addressTab === 'home'}
            >
              집
            </button>

            {/* 회사 */}
            <button
              type="button"
              className={addressTab === 'company' ? 'active' : ''}
              onClick={() => setAddressTab('company')}
              aria-pressed={addressTab === 'company'}
            >
              회사
            </button>

            {/* 배송지 추가 */}
            <button
              type="button"
              onClick={() => setShowModal(true)}
            >
              <i className="fa-solid fa-plus"></i>
            </button>
          </div>

          {/* 배송지 추가 모달 */}
          {showModal && (
            <div className="modal">
              <div className="modal_inner">

                <Add />

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="close_btn"
                  aria-label="배송지 추가 창 닫기"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>

              </div>
            </div>
          )}

          <div className="address_bottom">

            <div className="badge">

              {/* 기본 배송지일 때만 표시 */}
              {currentAddress.isDefault && (
                <p>기본 배송지</p>
              )}

              <p>로켓 가능</p>
              <p>와우 가능</p>

            </div>

            <div className="address">

              {/* 주소 */}
              <p>{currentAddress.address}</p>

              {/* 전화번호 */}
              <p>{currentAddress.phone}</p>

              {/* 배송 요청사항 */}
              <p>
                <strong>배송 요청사항 : </strong>
                {currentAddress.request}
              </p>

            </div>

          </div>
          {/* 배송 정보 영역 */}
          <div className="delivery">

            {/* 배송 날짜 선택 컴포넌트 */}
            <DeliveryDate />

            {/* 상품 목록 */}
            <div className="order_list">
              {products.map((product) => (
                <div className="order_item" key={product.id}>

                  {/* 상품 이미지 */}
                  <img
                    className="order_img"
                    src={product.image}
                    alt={product.name}
                  />

                  {/* 상품 정보 */}
                  <div className="order_info">
                    <p className="order_name">
                      {product.name}
                    </p>

                    <p className="order_quantity">
                      수량 : {product.quantity}개
                    </p>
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
          <input
            type="radio"
            id="money"
            name="payment"
            checked={payment === 'money'}
            onChange={() => setPayment('money')}
          />
          <label htmlFor="money">쿠페이 머니 : 0원</label>

          <input
            type="radio"
            id="card"
            name="payment"
            checked={payment === 'card'}
            onChange={() => setPayment('card')}
          />
          <label htmlFor="card">신용/체크카드</label>

          <input
            type="radio"
            id="other"
            name="payment"
            checked={payment === 'other'}
            onChange={() => setPayment('other')}
          />
          <label htmlFor="other">다른 결제 수단</label>
        </div>


        {/* ======================================
            02. 쿠페이 머니
        ====================================== */}

        {payment === 'money' && (
          <div className="money_payment">
            <p>ㆍ잔액이 부족할 경우, 결제 진행 시에 충전됩니다.</p>
            <p>ㆍ쿠페이 머니 충전 계좌는 마이쿠팡 - 결제수단/쿠페이 관리에서 변경 가능합니다.</p>
          </div>
        )}


        {/* ======================================
            03. 신용/체크카드
        ====================================== */}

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


        {/* ======================================
            04. 다른 결제 수단
        ====================================== */}

        {payment === 'other' && (
          <div className="other_payment_wrap">

            {/* 세부 결제 수단 선택 */}

            <div className="other_payment_option">
              <input
                type="radio"
                id="transfer"
                name="other_payment"
                checked={otherPayment === 'transfer'}
                onChange={() => setOtherPayment('transfer')}
              />
              <label htmlFor="transfer">계좌이체</label>

              <input
                type="radio"
                id="corporate"
                name="other_payment"
                checked={otherPayment === 'corporate'}
                onChange={() => setOtherPayment('corporate')}
              />
              <label htmlFor="corporate">법인카드</label>

              <input
                type="radio"
                id="mobile"
                name="other_payment"
                checked={otherPayment === 'mobile'}
                onChange={() => setOtherPayment('mobile')}
              />
              <label htmlFor="mobile">휴대폰</label>

              <input
                type="radio"
                id="virtual"
                name="other_payment"
                checked={otherPayment === 'virtual'}
                onChange={() => setOtherPayment('virtual')}
              />
              <label htmlFor="virtual">무통장입금(가상계좌)</label>
            </div>


            {/* 04-1. 계좌이체 */}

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


            {/* 04-2. 법인카드 */}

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


            {/* 04-3. 휴대폰 결제 */}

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

                <input
                  type="tel"
                  name="mobile_number"
                  placeholder="휴대폰 번호 입력"
                  maxLength={11}
                />

                <p>· 휴대폰 결제 금액은 다음 달 통신요금에 합산 청구됩니다.</p>
                <p>· 통신사별 결제 한도에 따라 이용이 제한될 수 있습니다.</p>
              </div>
            )}


            {/* 04-4. 무통장입금 */}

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

                <input
                  type="text"
                  name="depositor"
                  placeholder="입금자명 입력"
                />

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


        {/* ======================================
            05. 기본 결제 수단 설정
        ====================================== */}

        <div className="default_payment">
          <input type="checkbox" id="default_card" />
          <label htmlFor="default_card">기본 결제 수단으로 사용</label>
        </div>

      </div>
        </article>
        <article className="order_R">
          <div className="price_inner">

          <h3>최종 결제 금액</h3>

          {/* 총 선택 상품 금액 */}
          <div className="price_row">
            <span>총 상품 가격</span>
            <strong>114,000원</strong>
          </div>

          {/* 할인 금액 */}
          <div className="discount_area">

            <div className="price_row total_discount">
              <span>총 할인 금액</span>
              <strong>- 52,500원</strong>
            </div>

            <div className="price_row sub_discount">
              <span>쿠팡 할인</span>
              <span>- 40,000원</span>
            </div>

            <div className="price_row sub_discount">
              <span>쿠폰 할인</span>
              <span>- 12,500원</span>
            </div>

          </div>

          {/* 배송비 */}
          <div className="price_row delivery_price">
            <span>배송비</span>
            <strong>+ 0원</strong>
          </div>

          {/* 최종 주문 금액 */}
          <div className="price_row total_price">
            <span>총 주문 금액</span>
            <strong>61,500원</strong>
          </div>

        </div>

        {/* 약관 동의 */}
        <section className="agree">

          <div className="agree_row">
            <p>구매 조건 확인 및 결제 대행 서비스 약관 동의</p>
            <button type="button">보기</button>
          </div>

          <div className="agree_row">
            <p>쿠팡풀필먼트서비스(유)의 개인정보 제3자 제공 동의</p>
            <button type="button">보기</button>
          </div>

          <div className="agree_row">
            <p>개인정보 제3자 제공 동의</p>
            <button type="button">보기</button>
          </div>

          <div className="agree_row">
            <p>개인정보 수집 및 이용 안내</p>
            <button type="button">보기</button>
          </div>

          <p className="agree_notice">
            오픈마켓 상품의 경우, 쿠팡(주)는 통신판매중개자로서
            상품 정보 및 거래에 대한 책임을 지지 않습니다.
          </p>

        </section>

        <p className="agree_final">
          위 주문 내용을 확인하였으며, 회원 본인은 개인 정보 이용 및
          제공(해외 직구의 경우 국외제공) 및 결제에 동의합니다.
        </p>
        

        {/* 주문하기 버튼 */}
        <button
          type="button"
          className="order_btn"
          onClick={() => navigate('/sub/order_payment_complete')}
        >
          결제하기
        </button>
        </article>
      </div>
    </section>
    </main>
  );
}

export default OrderPayment;