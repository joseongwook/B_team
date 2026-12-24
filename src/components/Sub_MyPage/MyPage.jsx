// [역할] 최근 주문, 자주 구매한 상품과 추천 상품을 보여 줍니다.
// [흐름] 주소의 section과 page로 펼친 영역과 페이지를 복원합니다.

import wow from '../../assets/images/coupang_wow.svg';
import {useState} from 'react';
import QuantityControl from "../Common/QuantityControl";
import travel from '../../assets/images/coupang_travel.svg';
import play from '../../assets/images/coupang_play.svg';
import icon1 from '../../assets/images/mypage_menu_icon_1.svg';
import icon2 from '../../assets/images/mypage_menu_icon_2.svg';
import icon3 from '../../assets/images/mypage_menu_icon_3.svg';
import icon4 from '../../assets/images/mypage_menu_icon_4.svg';
import icon5 from '../../assets/images/mypage_menu_icon_5.svg';
import icon6 from '../../assets/images/mypage_menu_icon_6.svg';
import icon7 from '../../assets/images/mypage_menu_icon_7.svg';
import cart from '../../assets/images/mypage_cart_icon.svg';
import smile from '../../assets/images/icon_smile.svg';
import cash from '../../assets/images/icon_cash.svg';
import star from '../../assets/images/star.svg';
import '../styles/mypage.css';

import { useCustomerAuth } from '../../context/CustomerAuthContext';
import {useNavigate, useSearchParams} from 'react-router';
import { useShopData, imageUrl, discountRate, shippingBadge } from '../Common/shopData';
import useAddToCart from '../Common/useAddToCart';

const statuses = {
  ORDERED: '주문 완료', SHIPPING: '배송 중', DELIVERED: '배송 완료',
  COMPLETED: '구매 확정', CANCELLED: '주문 취소', RETURNED: '반품 완료',
};

function MyPage() {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({});
  const { user } = useCustomerAuth();
  const { loading, isAddingCart, handleCartAdd } = useAddToCart();
  const { userName, uid } = user?.userInfo ?? {};
  const [params, setParams] = useSearchParams();
  const section = params.get('section');
  const page = Number(params.get('page'));
  const view = {
    section: ['orders', 'frequent', 'recommendations'].includes(section) ? section : '',
    page: Number.isSafeInteger(page) && page > 0 && page <= 100000 ? page : 1,
  };
  const setView = ({ section, page }) => {
    const next = new URLSearchParams(params);
    if (section) {
      next.set('section', section);
      next.set('page', page);
    } else {
      next.delete('section');
      next.delete('page');
    }
    setParams(next);
  };
  const query = view.section ? `?section=${view.section}&page=${view.page}` : '';
  const { data, error, retry } = useShopData('/api/member/mypage' + query, uid);
  // [조회] 13번째 항목은 다음 페이지가 있다는 표시입니다. 화면에는 12개만 보여 줍니다.
  const rows = section => (data?.[section] || []).slice(0, 12);
  const orders = rows('orders');
  const frequent = rows('frequent');
  const recommendations = rows('recommendations');
  if (error) return <p role="alert">{error} <button type="button" onClick={retry}>다시 시도</button></p>;
  if (!data) return <p role="status">마이페이지를 불러오는 중입니다.</p>;
  const controls = section => view.section !== section
    ? <button type="button" onClick={() => setView({ section, page: 1 })}>전체보기</button>
    : <div>
        <button type="button" disabled={view.page === 1} onClick={() => setView({ section, page: view.page - 1 })}>이전</button>
        <span> {view.page}쪽 </span>
        <button type="button" disabled={!(data?.[section]?.length > 12)} onClick={() => setView({ section, page: view.page + 1 })}>다음</button>
        <button type="button" onClick={() => setView({ section: '', page: 1 })}>접기</button>
      </div>;
  const frequentProducts = frequent.map(item => {
    const base = Number(item.unit_base_quantity);
    const unitPrice = base && Number(item.unit_quantity) && item.unit_name
      ? `${base}${item.unit_name}당 ${Math.round(item.price * base / item.unit_quantity).toLocaleString('ko-KR')}원`
      : null;
    return {
      ...item, image: imageUrl(item.image), price: Number(item.price), unitPrice,
      originalPrice: Number(item.originalPrice) > Number(item.price) ? Number(item.originalPrice) : null,
      discount: discountRate(item.originalPrice, item.price) || null, quantity: quantities[item.id] ?? 1,
    };
  });
  const handleProduct = (item) => {
    if (item.pId == null) return;
    const query = item.categoryId ? '?category=' + item.categoryId : '';
    navigate(`/sub/productDetail/${item.pId}${query}`);
  }


  return (
    <div className='wrapper section_wrap'>
      <div className="mypage_wrap">
        <div className="mypage_top">
        {/* [화면] 마이페이지 제목 */}
        <h2>MY 쿠팡</h2>
        <p><img src={cash} alt="쿠팡 캐시" />쿠팡 캐시 <span>–</span></p>
      </div>

      <section className="mypage">

        {/* [화면] 왼쪽 영역 */}
        <section className="mypage_L">

          <h3>
            <img src={smile} alt="마이페이지" />
            {userName}님, 안녕하세요!
          </h3>

          <ul className="mypage_gnb">
            <li className="active">마이쿠팡 홈</li>
            <li>주문ㆍ배송 관리</li>
            <li>재구매ㆍ쇼핑 활동</li>
            <li>혜택ㆍ멤버십</li>
            <li>고객지원</li>
            <li>계정ㆍ설정</li>
          </ul>
        </section>

        {/* [화면] 오른쪽 영역 */}
        <section className="mypage_R">
          <div className="menu">
            <ul className="menu_top">
              <li><img src={icon1} alt="주문 배송내역" />주문ㆍ배송 내역</li>
              <li><img src={icon2} alt="찜 목록" />찜 목록</li>
              <li><img src={icon3} alt="결제수단 관리" />결제수단 관리</li>
              <li><img src={icon4} alt="최근 본 상품" />최근 본 상품</li>
              <li><img src={icon5} alt="자주 구매한 상품" />자주 구매한 상품</li>
            </ul>

            <ul className="menu_bottom">
              <li><img src={icon6} alt="리뷰 작성 및 확인" />리뷰 작성ㆍ확인</li>
              <li><img src={icon7} alt="쿠폰내역" />쿠폰 내역</li>
              <li><img src={wow} alt='로켓 와우' />와우 멤버십</li>
              <li><img src={travel} alt='쿠팡 트래블' />쿠팡 트래블</li>
              <li><img src={play} alt='쿠팡 플레이' />쿠팡 플레이</li>
            </ul>
          </div>


          <section className="my_products">

            {/* [화면] 최근 주문 */}
            <article className="recent_orders">
              <h3>최근 주문</h3>
              <div className="current_status">
                <h4>주문ㆍ배송 현황</h4>
                {controls('orders')}
              </div>
              <section className="current_status_wrap" style={view.section === 'orders' ? { display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' } : undefined}>
                {!orders.length && <p>{'최근 주문이 없습니다.'}</p>}
                {orders.map(item => (

                  <div className="product" key={item.id} onClick={() => handleProduct(item)}>
                    <div className="status_top">
                      <p>{item.date} 구매</p>
                      <p className={item.status === 'SHIPPING' ? 'shipping' : undefined}>
                        {statuses[item.status] || item.status}
                      </p>
                    </div>
                    <div className="product_img">
                      <img src={imageUrl(item.image)} alt={item.name} className="product_photo" />
                      {shippingBadge(item.shippingType, 'rocket_badge')}
                    </div>
                    <h5>{item.name}{item.pId == null && " (판매 종료)"}</h5>
                    <p className="quantity">수량 {item.quantity}개</p>
                    <p className="price"><strong>{Number(item.price).toLocaleString('ko-KR')}</strong>원</p>
                  </div>
                ))}
              </section>
            </article>


            <div className="products_bottom">

              {/* [화면] 자주 구매한 상품 */}
              <article className="frequent_products">

                <div className="frequent_products_top">
                  <h3>자주 구매한 상품</h3>
                  {controls('frequent')}
                </div>

                <section className="frequent_products_wrap">

                  {!frequent.length && <p>{'구매 내역이 없습니다.'}</p>}
                  {frequentProducts.map((item) => (

                    <div className="frequent_item" key={item.pId}>
                      {/* [화면] 상품 이미지 */}
                      <div className="product_img" onClick={() => handleProduct(item)}>
                        <img src={item.image} alt={item.name}/>
                      </div>

                      {/* [화면] 상품 정보 */}
                      <div className="product_info" onClick={() => handleProduct(item)}>
                        <div className="info_top">

                          {/* [화면] 구매 횟수 */}
                          <p className="purchase_count">{item.count}회 구매</p>

                          {/* [화면] 브랜드명이 있을 경우에만 출력 */}
                          {item.brand && (<p className="brand">{item.brand}</p>)}

                          {/* [화면] 상품명 */}
                          <h5>{item.name}</h5>
                        </div>

                        {/* [화면] 하단 가격 영역 */}
                        <div className="price_wrap">

                          {/* [화면] 정가가 있을 경우에만 출력 */}
                          {item.originalPrice && (
                            <del className="original_price">
                              {item.originalPrice.toLocaleString()}원
                            </del>
                          )}

                          <div className="price_info">
                            {/* [화면] 판매 가격 */}
                            <p className="price"><strong>{item.price.toLocaleString()}</strong>원</p>
                            {/* [화면] 할인율이 있을 경우에만 출력 */}
                            {item.discount && (<span className="discount">{item.discount}%</span>)}
                            {/* [화면] 단위 가격이 있을 경우에만 출력 */}
                            {item.unitPrice && (<span className="unit_price">{item.unitPrice}</span>)}
                          </div>
                        </div>
                      </div>

                      {/* [화면] 수량 및 장바구니 */}
                      <div className="product_actions">
                        <QuantityControl value={item.quantity} disabled={isAddingCart} onChange={value => setQuantities(prev => ({ ...prev, [item.id]: value }))} width="80px" height="30px" backgroundColor="#f5f5f5" color="#333333" border="1px solid #dddddd" borderRadius="5px" fontSize="14px" />
                        <button type="button" className="cart_btn" aria-label="장바구니 담기" disabled={loading || isAddingCart} onClick={() => handleCartAdd(item.id, item.quantity)}>
                          <img src={cart} alt='장바구니 담기' />
                        </button>
                      </div>
                    </div>
                  ))}
                </section>
              </article>


              {/* [화면] 맞춤 추천 상품 */}
              <article className="recommended_products">
                <div className="recommended_products_top">
                  <h3>{userName}님을 위한 추천 상품</h3>
                  {controls('recommendations')}
                </div>
                <section className="recommended_products_wrap" style={view.section === 'recommendations' ? { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', height: 'auto' } : undefined}>
                  {!recommendations.length && <p>{'추천 상품이 없습니다.'}</p>}
                  {recommendations.map(item => {
                    const rate = discountRate(item.originalPrice, item.price);
                    return (
                      <div className="product" key={item.pId} onClick={() => handleProduct(item)}>
                        <div className="product_img">
                          <img src={imageUrl(item.image)} alt={item.name} className="product_photo" />
                          {shippingBadge(item.shippingType, 'rocket_badge')}
                          {rate > 0 && <span className="discount">{rate}%</span>}
                        </div>
                        <h5>{item.name}</h5>
                        <div className="product_meta">
                          <div className="review">
                            <img src={star} alt="별점" className="rating" />
                            <p>{Number(item.rating).toFixed(1)}({Number(item.reviews).toLocaleString('ko-KR')})</p>
                          </div>
                          <p className="price"><strong>{Number(item.price).toLocaleString('ko-KR')}</strong>원</p>
                        </div>
                      </div>
                    );
                  })}
                </section>
              </article>

            </div>
          </section>

        </section>

      </section>
      </div>
    </div>

  );
}

export default MyPage;