import React, { useState, useRef, useEffect } from 'react';
import Banner01 from '../images/product_list/product_category_banner01.png';
import View2 from '../../assets/images/view2.svg';
import View3 from '../../assets/images/view3.svg';
import rocket from '../images/product_list/rocket.svg';
import cart from '../images/product_list/productlist_cart_icon.svg';
import star from '../images/product_list/star.svg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Scrollbar, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import '../styles/family.css';

import { DIAPER_ITEMS } from '../data/FamilyData';

function Family() {
  // 카테고리 탭 (기본값: 2 - 기저귀/물티슈)
  const [categoryTab, setCategoryTab] = useState(2);

  // PC 상품 열 개수 (기본값: 4열, 선택 가능: 3열 / 4열)
  const [columnCount, setColumnCount] = useState(4);

  const tabRef = useRef(null);
  const dragStateRef = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const updateScrollMask = () => {
    const el = tabRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;

    if (scrollWidth <= clientWidth + 1) {
      setIsAtStart(true);
      setIsAtEnd(true);
      return;
    }

    setIsAtStart(scrollLeft <= 1);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
  };

  useEffect(() => {
    updateScrollMask();
    window.addEventListener('resize', updateScrollMask);
    return () => window.removeEventListener('resize', updateScrollMask);
  }, []);

  const handleMouseDown = (e) => {
    const el = tabRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDragging: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    const drag = dragStateRef.current;
    const el = tabRef.current;
    if (!drag.isDragging || !el) return;

    const x = e.pageX - el.offsetLeft;
    if (Math.abs(x - drag.startX) > 5) {
      drag.moved = true;
    }
    el.scrollLeft = drag.scrollLeft - (x - drag.startX) * 1.5;
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.isDragging = false;
  };

  const handleClick = (id) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    setCategoryTab(id);
  };

  const categories = [
    { id: 1, name: '전체' },
    { id: 2, name: '기저귀/물티슈' },
    { id: 3, name: '스킨케어/목욕/위생용품' },
    { id: 4, name: '수유/이유용품/식기' },
    { id: 5, name: '유모차/카시트/출산용품' },
    { id: 6, name: '매트/실내용품/가구' },
    { id: 7, name: '신생아/유아패션' },
    { id: 8, name: '아동/주니어패션' },
    { id: 9, name: '신발/가방/지갑' },
    { id: 10, name: '모자/장갑/기타잡화' },
    { id: 11, name: '블록/작동완구' },
    { id: 12, name: '승용/스포츠/물놀이완구' },
    { id: 13, name: '학습/교육완구' },
    { id: 14, name: '유아장난감' },
    { id: 15, name: '역할놀이/인형/피규어' }
  ];

  return (
    <>
      <main>
        <section className="section_wrap family_page">
          {/* 상단 */}
          <article className='family_top'>
            <div className='title_wrap'>
              <h2 className='section_title'>패밀리</h2>
              <div className='category_path_box'>
                <div className='path'>
                  <ul className='path_list'>
                    <li className='list_item'><a href="#none" title="">패밀리</a></li>
                    <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
                    <li className='list_item'><a href="#none" title="">유아용품</a></li>
                    <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
                    <li className='list_item on'><a href="#none" title="">기저귀</a></li>
                  </ul>
                </div>
              </div>
              <div className='category_banner_wrap'>
                <Swiper
                  modules={[Pagination, Autoplay, Scrollbar, EffectFade]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  spaceBetween={16} //슬라이드간격
                  slidesPerView={1} //보여지는 슬라이드 개수
                  loop={true}
                  autoplay={{ delay: 3000 }} //자동슬라이드시간
                  pagination={{ type: 'bullets', clickable: true }}
                  scrollbar={{ draggable: true }} //터치스크롤 가능 여부
                  className='family_category_slide01' //슬라이드서식 적용하고 싶으면 작성하기
                >
                  <SwiperSlide>
                    <div className='text_box'>
                      <p className='txt_p'>
                        <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                        노브랜드1<br />팬티형 아기기저귀
                        <span className='txt_span'>Baby pull up Diapers</span>
                      </p>
                    </div>
                    <div className='img_box'>
                      <img src={Banner01} alt="유아용품" />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className='text_box'>
                      <p className='txt_p'>
                        <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                        노브랜드2<br />팬티형 아기기저귀
                        <span className='txt_span'>Baby pull up Diapers</span>
                      </p>
                    </div>
                    <div className='img_box'>
                      <img src={Banner01} alt="유아용품" />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className='text_box'>
                      <p className='txt_p'>
                        <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                        노브랜드3<br />팬티형 아기기저귀
                        <span className='txt_span'>Baby pull up Diapers</span>
                      </p>
                    </div>
                    <div className='img_box'>
                      <img src={Banner01} alt="유아용품" />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className='text_box'>
                      <p className='txt_p'>
                        <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                        노브랜드4<br />팬티형 아기기저귀
                        <span className='txt_span'>Baby pull up Diapers</span>
                      </p>
                    </div>
                    <div className='img_box'>
                      <img src={Banner01} alt="유아용품" />
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </article>

          {/* 하단 */}
          <div className="family_bottom">

            {/* 카테고리 탭 */}
            <div
              ref={tabRef}
              onScroll={updateScrollMask}
              className={`category_tab ${!isAtStart ? 'has-left-fade' : ''} ${
                !isAtEnd ? 'has-right-fade' : ''
              }`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
            >
              {categories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`category_btn ${
                    categoryTab === item.id ? 'active' : ''
                  }`}
                  onClick={() => handleClick(item.id)}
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
                    className="select_btn"
                  >
                    추천순
                  </button>
                  <button
                    type="button"
                    className={`layout_btn ${columnCount === 3 ? 'active' : ''}`}
                    onClick={() => setColumnCount(3)}
                    aria-pressed={columnCount === 3}
                    aria-label="3열 보기"
                  >
                    <img src={View2} alt="3열 보기" />
                  </button>
                  <button
                    type="button"
                    className={`layout_btn ${columnCount === 4 ? 'active' : ''}`}
                    onClick={() => setColumnCount(4)}
                    aria-pressed={columnCount === 4}
                    aria-label="4열 보기"
                  >
                    <img src={View3} alt="4열 보기" />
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
                      <ul className={`product_list column${columnCount}`}>
                        {DIAPER_ITEMS.map((item) => (
                          <li key={item.id} className="product_list_item">
                            <div className="img_box">
                              <span className="rocket_badge">
                                <img src={rocket} alt="로켓배송" />
                              </span>

                              {item.hasCart && (
                                <button
                                  type="button"
                                  className="cart_btn"
                                  aria-label="장바구니 담기"
                                >
                                  <img src={cart} alt="장바구니 담기" />
                                </button>
                              )}

                              <img src={item.img} alt={item.alt} />

                              {item.discount > 0 && (
                                <strong className="discount_badge">
                                  {item.discount}
                                  <span className="percent">%</span>
                                </strong>
                              )}
                            </div>

                            <div className="text_box">
                              <div className="info_box top">
                                <p className="txt_p">
                                  {item.title[0]}
                                  {item.title[1] && (
                                    <>
                                      <br />
                                      {item.title[1]}
                                    </>
                                  )}
                                </p>
                                {item.cost && item.cost !== '0 원' && (
                                  <span className="price cost">{item.cost}</span>
                                )}
                              </div>

                              <div className="info_box bottom">
                                <div className="txt_p">
                                  <img src={star} alt="별점아이콘" />
                                  <span className="rating_score">{item.rating}</span>
                                  <span className="review_count">{item.reviewCount}</span>
                                </div>
                                <div className="price_info">
                                  <strong className="price discount">
                                    {item.discountPrice} <span className="price_won">원</span>
                                  </strong>
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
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
