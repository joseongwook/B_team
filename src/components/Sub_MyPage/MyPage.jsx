// src/components/Sub_MyPage/MyPage.jsx
import wow from '../../assets/images/coupang_wow.svg';
import travel from '../../assets/images/coupang_travel.svg';
import play from '../../assets/images/coupang_play.svg';
import product1 from '../images/my_page/product1.svg';
import product2 from '../images/my_page/product2.svg';
import product3 from '../images/my_page/product3.svg';
import product4 from '../images/my_page/product4.svg';
import product5 from '../images/my_page/product5.svg';
import '../styles/MyPage.scss';

function MyPage() {

      // ======================================
      // 01. 상품 데이터_주문배송현황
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
  return (
    <section className="mypage section_wrap">

      {/* 마이페이지 제목 */}
      <h2>MY 쿠팡</h2>

      {/* 왼쪽 영역 */}
      <section className="mypage_L">
        <h3>
          <i className="fa-regular fa-face-smile"></i>
          000님, 안녕하세요!
        </h3>

        <ul className="mypage_gnb">
          <li>마이쿠팡 홈</li>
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
            <li><i className="fa-solid fa-receipt"></i>주문ㆍ배송 내역</li>
            <li><i className="fa-regular fa-heart"></i>찜 목록</li>
            <li><i className="fa-regular fa-credit-card"></i>결제수단 관리</li>
            <li><i className="fa-regular fa-clock"></i>최근 본 상품</li>
            <li><i className="fa-solid fa-basket-shopping"></i>자주 구매한 상품</li>
          </ul>

          <ul className="menu_bottom">
            <li><i className="fa-regular fa-pen-to-square"></i>리뷰 작성ㆍ확인</li>
            <li><i className="fa-solid fa-ticket"></i>쿠폰 내역</li>
            <li><img src={wow} alt='로켓 와우' />와우 멤버십</li>
            <li><img src={travel} alt='쿠팡 트래블' />쿠팡 트래블</li>
            <li><img src={play} alt='쿠팡 플레이' />쿠팡 플레이</li>
          </ul>
        </div>
        <section className="my_products">

        {/* 01. 최근 주문 */}
        <article className="recent_orders">
          <h3>최근 주문</h3>
        </article>

        <div className="products_bottom">

          {/* 02. 자주 구매한 상품 */}
          <article className="frequent_products">
            <h3>자주 구매한 상품</h3>
          </article>

          {/* 03. 맞춤 추천 상품 */}
          <article className="recommended_products">
            <h3>000님을 위한 추천 상품</h3>
          </article>

        </div>
      </section>

      </section>

    </section>
  );
}

export default MyPage;