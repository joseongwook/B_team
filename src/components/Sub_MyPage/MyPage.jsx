// src/components/Sub_MyPage/MyPage.jsx
import wow from '../../assets/images/coupang_wow.svg';

// 배송 로고
import rocket from '../../assets/images/rocket.svg';

import travel from '../../assets/images/coupang_travel.svg';
import play from '../../assets/images/coupang_play.svg';
import product1 from '../images/my_page/product1.svg';
import product2 from '../images/my_page/product2.svg';
import product3 from '../images/my_page/product3.svg';
import product4 from '../images/my_page/product4.svg';
import product5 from '../images/my_page/product5.svg';
import product6 from '../images/my_page/product6.svg';
import product7 from '../images/my_page/product7.svg';
import product8 from '../images/my_page/product8.svg';
import product9 from '../images/my_page/product9.svg';
import product10 from '../images/my_page/product10.svg';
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
import '../styles/MyPage.scss';

function MyPage() {

      // ======================================
      // 01. 상품 데이터_주문 배송 현황
      // ======================================
    
      const products = [
        {
          id: 1,
          date: '2026.10.31 구매',
          delivery: '배송 중',
          image: product1,
          name: '하기스 네이처메이드 밴드형 기저귀 남녀공용 4단계',
          quantity: 1,
          price: 23200
        },
        {
          id: 2,
          date: '2026.09.15 구매',
          delivery: '배송 완료',
          image: product2,
          name: '유메르 코넬리 블라우스 [6colors]',
          quantity: 1,
          price: 57200
        },
        {
          id: 3,
          date: '2026.07.23 구매',
          delivery: '배송 완료',
          image: product3,
          name: '프론트로우 [Premium] Cashmere Knit Cardigam_8color',
          quantity: 1,
          price: 88600
        },
        {
          id: 4,
          date: '2026.02.09 구매',
          delivery: '배송 완료',
          image: product4,
          name: '온앤온 퍼카라 레더 하프 구스 다운 NEP6XMA10_10',
          quantity: 1,
          price: 92100
        },
        {
          id: 5,
          date: '2026.01.21 구매',
          delivery: '배송 완료',
          image: product5,
          name: '시드라마 CLOUD SEARING FUR COAT',
          quantity: 1,
          price: 44700
        }
      ];

      // ======================================
      // 02. 상품 데이터_자주 구매한 상품
      // ======================================

      const frequentProducts = [
        {
          id: 1,
          image: product1,
          count: 10,
          name: '하기스 네이처메이드 밴드형 기저귀, 남녀공용 4단계 120매',
          price: 54400,
          unitPrice: '1개당 453원',
          quantity: 1
        },
        {
          id: 2,
          image: product9,
          count: 1,
          brand: '디마레',
          name: '시그니처 캐시미어 니트 후드집업',
          originalPrice: 200000,
          price: 174598,
          discount: 45,
          quantity: 1
        },
        {
          id: 3,
          image: product10,
          count: 2,
          name: '풀무원 토이쿠키 만들기 숲속 동물들 생일파티 (냉동)',
          originalPrice: 8900,
          price: 8400,
          discount: 5,
          unitPrice: '1세트당 8400원',
          quantity: 1
        }
      ];
  return (
    <div className='wrapper section_wrap'>
      <div className="mypage_wrap">
        <div className="mypage_top">
        {/* 마이페이지 제목 */}
        <h2>MY 쿠팡</h2>
        <p><img src={cash} alt="쿠팡 캐시" />쿠팡 캐시 <span>0000원</span></p>
      </div>

      <section className="mypage">

        {/* 왼쪽 영역 */}
        <section className="mypage_L">

          <h3>
            <img src={smile} alt="마이페이지" />
            000님, 안녕하세요!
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

        {/* 오른쪽 영역 */}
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

            {/* 01. 최근 주문 */}
            <article className="recent_orders">
              <h3>최근 주문</h3>
              <div className="current_status">
                <h4>주문ㆍ배송 현황</h4>
                <button type="button" value='주문ㆍ배송 현황 전체보기'>전체보기</button>
              </div>
              <section className="current_status_wrap">
                <div className="product">
                  <div className="status_top">
                    <p>2026.10.31 구매</p>
                    <p className="shipping">배송 중</p>
                  </div>
                  <div className="product_img">
                    <img
                      src={product1}
                      alt="하기스 밴드형 기저귀"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                  </div>
                  <h5>하기스 네이처메이드 밴드형 기저귀 남녀공용 4단계</h5>
                  <p className="quantity">수량 1개</p>
                  <p className="price"><strong>23,200</strong>원</p>
                </div>
                <div className="product">
                  <div className="status_top">
                    <p>2026.09.15 구매</p>
                    <p>배송 완료</p>
                  </div>
                  <div className="product_img">
                    <img
                      src={product2}
                      alt="유메르 코넬리 블라우스(6colors)"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                  </div>
                  <h5>유메르 코넬리 블라우스(6colors)</h5>
                  <p className="quantity">수량 1개</p>
                  <p className="price"><strong>57,200</strong>원</p>
                </div>
                <div className="product">
                  <div className="status_top">
                    <p>2026.07.23 구매</p>
                    <p>배송 완료</p>
                  </div>
                  <div className="product_img">
                    <img
                      src={product3}
                      alt="프론트로우 캐시미어 니트 가디건"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                  </div>
                  <h5>프론트로우<br/>[Premium] Cashmere Knit Cardigan_8color</h5>
                  <p className="quantity">수량 1개</p>
                  <p className="price"><strong>88,600</strong>원</p>
                </div>
                <div className="product">
                  <div className="status_top">
                    <p>2026.02.09 구매</p>
                    <p>배송 완료</p>
                  </div>
                  <div className="product_img">
                    <img
                      src={product4}
                      alt="온앤온 퍼카라 레더 하프 구스 다운"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                  </div>
                  <h5>온앤온<br/>퍼카라 레더 하프 구스 다운 NEP6XMA10_10</h5>
                  <p className="quantity">수량 1개</p>
                  <p className="price"><strong>92,100</strong>원</p>
                </div>
              </section>
            </article>


            <div className="products_bottom">

              {/* 02. 자주 구매한 상품 */}
              <article className="frequent_products">

                <div className="frequent_products_top">
                  <h3>자주 구매한 상품</h3>
                  <button type="button">전체보기</button>
                </div>

                <section className="frequent_products_wrap">

                  {frequentProducts.map((item) => (

                    <div className="frequent_item" key={item.id}>

                      {/* 01. 상품 이미지 */}
                      <div className="product_img">
                        <img
                          src={item.image}
                          alt={item.name}
                        />
                      </div>

                      {/* 02. 상품 정보 */}
                      <div className="product_info">

                        <div className="info_top">

                          {/* 구매 횟수 */}
                          <p className="purchase_count">
                            {item.count}회 구매
                          </p>

                          {/* 브랜드명이 있을 경우에만 출력 */}
                          {item.brand && (
                            <p className="brand">{item.brand}</p>
                          )}

                          {/* 상품명 */}
                          <h5>{item.name}</h5>

                        </div>

                        {/* 하단 가격 영역 */}
                        <div className="price_wrap">

                          {/* 정가가 있을 경우에만 출력 */}
                          {item.originalPrice && (
                            <del className="original_price">
                              {item.originalPrice.toLocaleString()}원
                            </del>
                          )}

                          <div className="price_info">

                            {/* 판매 가격 */}
                            <p className="price">
                              <strong>{item.price.toLocaleString()}</strong>원
                            </p>

                            {/* 할인율이 있을 경우에만 출력 */}
                            {item.discount && (
                              <span className="discount">
                                {item.discount}%
                              </span>
                            )}

                            {/* 단위 가격이 있을 경우에만 출력 */}
                            {item.unitPrice && (
                              <span className="unit_price">
                                {item.unitPrice}
                              </span>
                            )}

                          </div>

                        </div>

                      </div>

                      {/* 03. 수량 및 장바구니 */}
                      <div className="product_actions">

                        <div className="quantity_control">

                          <button type="button" aria-label="수량 감소">
                            <i className="fa-solid fa-minus"></i>
                          </button>

                          <span>{item.quantity}</span>

                          <button type="button" aria-label="수량 증가">
                            <i className="fa-solid fa-plus"></i>
                          </button>

                        </div>

                        <button
                          type="button"
                          className="cart_btn"
                          aria-label="장바구니 담기"
                        >
                          <img src={cart} alt='장바구니 담기' />
                        </button>

                      </div>

                    </div>

                  ))}

                </section>

              </article>


              {/* 03. 맞춤 추천 상품 */}
              <article className="recommended_products">
                <div className="recommended_products_top">
                  <h3>000님을 위한 추천 상품</h3>
                  <button type="button" value='추천 상품 전체보기'>전체보기</button>
                </div>
                <section className="recommended_products_wrap">
                <div className="product">
                  <div className="product_img">
                    <img
                      src={product6}
                      alt="샤드라마 클라우드 시어링 퍼 코트 베이지"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                    <span className="discount">
                      40%
                    </span>
                  </div>
                  <h5>샤드라마 CLOUD SEARING FUR COAT [BEIGE]</h5>
                  <div className="product_meta">
                    <div className="review">
                      <img
                        src={star}
                        alt="별점"
                        className="rating"
                      />
                      <p>4.1(2,511)</p>
                    </div>
                    <p className="price"><strong>50,307</strong>원</p>
                  </div>
                </div>
                <div className="product">
                  <div className="product_img">
                    <img
                      src={product7}
                      alt="로브로브 스너그 하이넥 퍼 자켓 미스티 베이지"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                    <span className="discount">
                      48%
                    </span>
                  </div>
                  <h5>로브로브 스너그 하이넥 퍼 자켓_MISTY BEIGE</h5>
                  <div className="product_meta">
                    <div className="review">
                      <img
                        src={star}
                        alt="별점"
                        className="rating"
                      />
                      <p>4.5(2,111)</p>
                    </div>
                    <p className="price"><strong>132,387</strong>원</p>
                  </div>
                </div>
                <div className="product">
                  <div className="product_img">
                    <img
                      src={product8}
                      alt="마르벳 볼레로 퍼 자켓 아이보리, 블랙"
                      className="product_photo"
                    />
                    <img
                      src={rocket}
                      alt="로켓배송 뱃지"
                      className="rocket_badge"
                    />
                    <span className="discount">
                      10%
                    </span>
                  </div>
                  <h5>마르벳 Bolero Fur Jacket_아이보리, 블랙</h5>
                  <div className="product_meta">
                    <div className="review">
                      <img
                        src={star}
                        alt="별점"
                        className="rating"
                      />
                      <p>3.4(1,531)</p>
                    </div>
                    <p className="price"><strong>105,720</strong>원</p>
                  </div>
                </div>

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