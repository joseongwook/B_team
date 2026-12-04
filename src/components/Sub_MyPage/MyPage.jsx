// src/components/Sub_MyPage/MyPage.jsx
import wow from '../../assets/images/coupang_wow.svg';
import travel from '../../assets/images/coupang_travel.svg';
import play from '../../assets/images/coupang_play.svg';
import product1 from '../images/my_page/product1.svg';
import product2 from '../images/my_page/product2.svg';
import product3 from '../images/my_page/product3.svg';
import product4 from '../images/my_page/product4.svg';
import product5 from '../images/my_page/product5.svg';
import icon1 from '../../assets/images/mypage_menu_icon_1.svg';
import icon2 from '../../assets/images/mypage_menu_icon_2.svg';
import icon3 from '../../assets/images/mypage_menu_icon_3.svg';
import icon4 from '../../assets/images/mypage_menu_icon_4.svg';
import icon5 from '../../assets/images/mypage_menu_icon_5.svg';
import icon6 from '../../assets/images/mypage_menu_icon_6.svg';
import icon7 from '../../assets/images/mypage_menu_icon_7.svg';
import smile from '../../assets/images/icon_smile.svg';
import cash from '../../assets/images/icon_cash.svg';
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
      console.log(products);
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
                    <p>배송 중</p>
                  </div>
                  <img src={product1} alt='하기스 밴드형 기저귀' />
                  <p>수량 1개</p>
                  <p>23200 원</p>
                </div>
              </section>
            </article>

            <div className="products_bottom">

              {/* 02. 자주 구매한 상품 */}
              <article className="frequent_products">
                <div className="frequent_products_top">
                  <h3>자주 구매한 상품</h3>
                  <button type="button" value='자주 구매한 상품 전체보기'>전체보기</button>
                </div>
                <section className="frequent_products_wrap">

                </section>
              </article>

              {/* 03. 맞춤 추천 상품 */}
              <article className="recommended_products">
                <div className="recommended_products_top">
                  <h3>000님을 위한 추천 상품</h3>
                  <button type="button" value='추천 상품 전체보기'>전체보기</button>
                </div>
                <section className="recommended_products_wrap">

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