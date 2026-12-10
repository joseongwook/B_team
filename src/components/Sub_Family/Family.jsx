import React, { useState } from 'react';
import product1 from '../images/product_list/productlist_family_01.jpg';
import product2 from '../images/product_list/productlist_family_02.jpg';
import product3 from '../images/product_list/productlist_family_03.jpg';
import product4 from '../images/product_list/productlist_family_04.jpg';
import product5 from '../images/product_list/productlist_family_05.jpg';
import product6 from '../images/product_list/productlist_family_06.jpg';
import product7 from '../images/product_list/productlist_family_07.jpg';
import product8 from '../images/product_list/productlist_family_08.jpg';
import product9 from '../images/product_list/productlist_family_09.jpg';
import product10 from '../images/product_list/productlist_family_10.jpg';
import product11 from '../images/product_list/productlist_family_11.jpg';
import product12 from '../images/product_list/productlist_family_12.jpg';
import product13 from '../images/product_list/productlist_family_13.jpg';
import product14 from '../images/product_list/productlist_family_14.jpg';
import product15 from '../images/product_list/productlist_family_15.jpg';
import product16 from '../images/product_list/productlist_family_16.jpg';
import product17 from '../images/product_list/productlist_family_17.jpg';
import product18 from '../images/product_list/productlist_family_18.jpg';
import array from '../images/product_list/array.svg';
import rocket from '../images/product_list/rocket.svg';
import cart from '../images/product_list/productlist_cart_icon.svg';
import star from '../images/product_list/star.svg';

import '../styles/family.css';

function Family() {

  // 배너 페이지네이션
  const [slide, setSlide] = useState(0);

  // 카테고리 탭
  const [categoryTab, setCategoryTab] = useState(1);

  const categories = [
    { id: 1, name: '전체' },
    { id: 2, name: '기저귀' },
    { id: 3, name: '분유' },
    { id: 4, name: '아기 간식' },
    { id: 5, name: '유아 식기 / 이유 용품' },
    { id: 6, name: '유아 장난감' },
    { id: 7, name: '유모차' }
  ];


  // 기저귀 상품 데이터
  // ========================================

  const diaperProducts = [
    {
      id: 1,
      image: product1,
      rocket: true,
      brand: '노브랜드',
      name: '아기 기저귀 4단계 특대형 28매',
      originalPrice: 12000,
      price: 8380,
      discount: 28,
      rating: 4.1,
      review: 2511
    },
    {
      id: 2,
      image: product2,
      rocket: true,
      brand: '하기스',
      name: '네이처메이드 밴드형 기저귀 아동공용 2단계, 174매',
      originalPrice: 90600,
      price: 54450,
      discount: 40,
      rating: 5.0,
      review: 15490
    },
    {
      id: 3,
      image: product3,
      rocket: true,
      brand: '팸퍼스',
      name: '2026 통잠 팬티형 기저귀 남녀공용, 5단계, 26매',
      originalPrice: null,
      price: 14030,
      discount: 0,
      rating: 5.0,
      review: 6598
    },
    {
      id: 4,
      image: product4,
      rocket: true,
      brand: '하기스',
      name: '2027 네이처메이드밤부 팬티형 기저귀 남아용',
      originalPrice: 127000,
      price: 82400,
      discount: 35,
      rating: 5.0,
      review: 13
    },
    {
      id: 5,
      image: product5,
      rocket: true,
      brand: '하기스',
      name: '2027 중형 3단계 스킨에센셜 팬티형 기저귀 남아공용',
      originalPrice: 114000,
      price: 76300,
      discount: 33,
      rating: 5.0,
      review: 111
    },
    {
      id: 6,
      image: product6,
      rocket: true,
      brand: '하기스',
      name: '보송보송 팬티형 기저귀 공용, 6단계, 80매',
      originalPrice: 54500,
      price: 41400,
      discount: 24,
      rating: 4.9,
      review: 18571
    },
    {
      id: 7,
      image: product7,
      rocket: true,
      brand: '나비잠',
      name: '기저귀 울트라씬 듀얼핏 팬티 4팩',
      originalPrice: 69000,
      price: 55500,
      discount: 19,
      rating: 5.0,
      review: 117
    },
    {
      id: 8,
      image: product8,
      rocket: true,
      brand: '나비잠',
      name: '매직소프트 밴드형 기저귀 유아용, 소형(S), 176매',
      originalPrice: 43900,
      price: 42900,
      discount: 2,
      rating: 4.7,
      review: 1235
    },
    {
      id: 9,
      image: product9,
      rocket: true,
      brand: '보솜이',
      name: '메가드라이 팬티형 기저귀 공용, 4단계, 30매',
      originalPrice: 11800,
      price: 8900,
      discount: 24,
      rating: 5.0,
      review: 1145
    },
    {
      id: 10,
      image: product10,
      rocket: true,
      brand: '슈퍼대디',
      name: '허니드림 팬티형 기저귀 남녀공용, 대형(L), 128매',
      originalPrice: 41900,
      price: 27790,
      discount: 33,
      rating: 5.0,
      review: 2517
    },
    {
      id: 11,
      image: product11,
      rocket: true,
      brand: '나비잠',
      name: '울트라씬 듀얼핏 팬티기저귀 1팩, 26매, 특대형(XL)',
      originalPrice: 11500,
      price: 9890,
      discount: 14,
      rating: 5.0,
      review: 2168
    },
    {
      id: 12,
      image: product12,
      rocket: true,
      brand: '하기스',
      name: '매직컴포트 신생아용 1단계 공용 60매',
      originalPrice: 25000,
      price: 16880,
      discount: 32,
      rating: 5.0,
      review: 13549
    },
    {
      id: 13,
      image: product13,
      rocket: true,
      brand: '페넬로페',
      name: '뉴 미라클 올데이 팬티 기저귀 여아용, 5단계, 112매',
      originalPrice: 71200,
      price: 41610,
      discount: 41,
      rating: 5.0,
      review: 2186
    },
    {
      id: 14,
      image: product14,
      rocket: true,
      brand: '그린핑거',
      name: '라라소프트 팬티형 기저귀 남녀공용, 5단계, 16매',
      originalPrice: 8700,
      price: 7030,
      discount: 19,
      rating: 5.0,
      review: 2344
    },
    {
      id: 15,
      image: product15,
      rocket: true,
      brand: '하기스',
      name: '네이처메이드 이른둥이 공용 중형 1팩',
      originalPrice: null,
      price: 16770,
      discount: 0,
      rating: 4.4,
      review: 28
    },
    {
      id: 16,
      image: product16,
      rocket: true,
      brand: '킨도',
      name: '프리미엄 오슬림 팬티형 기저귀 아동용, 7단계, 52매',
      originalPrice: null,
      price: 31200,
      discount: 0,
      rating: 5.0,
      review: 1669
    },
    {
      id: 17,
      image: product17,
      rocket: true,
      brand: '로맘스',
      name: '에어키키 팬티형 기저귀 아동용, 5단계, 104매',
      originalPrice: null,
      price: 35900,
      discount: 0,
      rating: 5.0,
      review: 10369
    },
    {
      id: 18,
      image: product18,
      rocket: true,
      brand: '굿나이트',
      name: '팬티형 기저귀 남아용, 중형(M), 20매',
      originalPrice: 17970,
      price: 14350,
      discount: 20,
      rating: 5.0,
      review: 1963
    }
  ];

  return (
    <>
      <main>
        <section className="section_wrap family_page">
          {/* 상단 */}
          <div className="family_top">
            <h2>패밀리</h2>
            <a href="#none">패밀리 <span>&gt;</span> 유아용품 <span>&gt;</span> 기저귀</a>

            {/* 메인 배너 */}
            <div className="banner">
              <div className="banner_L">
                <p>
                  브랜드가 아니다. 소비자다.

                  <span>
                    노브랜드<br />
                    팬티형 아기기저귀
                  </span>

                  <span>
                    Baby pull up Diapers
                  </span>
                </p>
              </div>
              
              <div className="banner_R">
              <img
                src={product1}
                alt="노브랜드 기저귀"
              />
              </div>
            </div>

            {/* 배너 페이지네이션 */}
            <div className="slide_control">
              {[0, 1, 2, 3].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={slide === item ? 'active' : ''}
                  onClick={() => setSlide(item)}
                  aria-label={`${item + 1}번 슬라이드`}
                  aria-pressed={slide === item}
                />
              ))}
            </div>

          </div>


          {/* 하단 */}

          <div className="family_bottom">

            {/* 카테고리 탭 */}
            <div className="category_tab">

              {categories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`category_btn ${
                    categoryTab === item.id ? 'active' : ''
                  }`}
                  onClick={() => setCategoryTab(item.id)}
                  aria-pressed={categoryTab === item.id}
                >
                  {item.name}
                </button>
              ))}

            </div>

            <div className="bottom_main">
              {/* 공통 - 필터 */}
              <div className="bottom_L">
                <div className="filter">
                  <p>필터</p>
                  <div className="filter_box">
                    <dl>
                      <dt>필터</dt>
                      <dd>단계/크기</dd>
                      <dd>형태</dd>
                      <dd>가격</dd>
                      <dd>브랜드</dd>
                      <dd>성별</dd>
                      <dd>계절</dd>
                      <dd>색상</dd>
                    </dl>
                  </div>

                </div>
              </div>

              <div className="bottom_R">
                {/* 공통 - 위쪽 버튼 */}
                <div className="filter_btn">
                  <button
                    type="button"
                    className="array_btn"
                    aria-label="정렬기준"
                  >
                    추천순
                  </button>
                  <button
                    type="button"
                    className="array_btn"
                    aria-label="정렬"
                  >
                    <img src={array} alt="정렬" />
                  </button>
                </div>

                {/* 카테고리별 컨텐츠 */}
                <div className="category_content">

                  {/* 전체 */}
                  {categoryTab === 1 && (
                    <div className="category_all">
                      <p>전체</p>
                    </div>
                  )}

                  {/* 기저귀 */}
                  {categoryTab === 2 && (
                    <div className="category_diaper">

                      <div className="product_list">

                        {diaperProducts.map((item) => (
                          <div className="product_card" key={item.id}>

                            {/* 상품 이미지 영역 */}
                            <div className="product_img">

                              <img
                                className="product_photo"
                                src={item.image}
                                alt={item.name}
                              />

                              {/* 로켓배송 배지 */}
                              {item.rocket && (
                                <img
                                  className="rocket_badge"
                                  src={rocket}
                                  alt="로켓배송"
                                />
                              )}

                              {/* 장바구니 버튼 */}
                              <button
                                type="button"
                                className="cart_btn"
                                aria-label="장바구니 담기"
                              >
                                <img
                                  className="cart_badge"
                                  src={cart}
                                  alt="장바구니 담기"
                                />
                              </button>

                              {/* 할인율 */}
                              {item.discount > 0 && (
                                <span className="discount">
                                  {item.discount}%
                                </span>
                              )}

                            </div>


                            {/* 상품 정보 영역 */}
                            <div className="product_info">

                              <div className="product_top">
                                {/* 브랜드 */}
                                {item.brand && (
                                  <p className="brand">
                                    {item.brand}
                                  </p>
                                )}

                                {/* 상품명 */}
                                <p className="product_name">
                                  {item.name}
                                </p>
                              </div>


                              {/* 하단 별점 및 가격 */}
                              <div className="product_bottom">

                                {/* 별점 및 리뷰 */}
                                <div className="rating">
                                  <img
                                  className="rating_badge"
                                  src={star}
                                  alt="별점"
                                />

                                  <span>
                                    {item.rating.toFixed(1)}
                                  </span>

                                  <span className="review">
                                    ({item.review.toLocaleString()})
                                  </span>
                                </div>


                                {/* 가격 */}
                                <div className="price_wrap">

                                  {item.originalPrice > item.price && (
                                    <del className="original_price">
                                      {item.originalPrice.toLocaleString()}원
                                    </del>
                                  )}

                                  <p className="price">
                                    <strong>
                                      {item.price.toLocaleString()}
                                    </strong>
                                    원
                                  </p>

                                </div>

                              </div>

                            </div>

                          </div>
                        ))}

                      </div>

                    </div>
                  )}

                  {/* 분유 */}
                  {categoryTab === 3 && (
                    <div className="category_formula">
                      <p>분유</p>
                    </div>
                  )}

                  {/* 아기 간식 */}
                  {categoryTab === 4 && (
                    <div className="category_snack">
                      <p>아기 간식</p>
                    </div>
                  )}

                  {/* 유아 식기 / 이유 용품 */}
                  {categoryTab === 5 && (
                    <div className="category_tableware">
                      <p>유아 식기 / 이유 용품</p>
                    </div>
                  )}

                  {/* 유아 장난감 */}
                  {categoryTab === 6 && (
                    <div className="category_toy">
                      <p>유아 장난감</p>
                    </div>
                  )}

                  {/* 유모차 */}
                  {categoryTab === 7 && (
                    <div className="category_stroller">
                      <p>유모차</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </section>
      </main>
    </>
  );
}

export default Family;