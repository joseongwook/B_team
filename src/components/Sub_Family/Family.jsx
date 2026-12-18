import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Banner01 from '../images/product_list/product_category_banner01.png';
import View2 from '../../assets/images/view2.svg';
import View3 from '../../assets/images/view3.svg';
import rocket from '../images/product_list/rocket.svg';
import cart from '../images/product_list/productlist_cart_icon.svg';
import Down from '../../assets/images/down_arrow_icon.svg';
import star from '../images/product_list/star.svg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Scrollbar, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import '../styles/family.css';
import ProductFilter from '../Sub_ProductList/ProductFilter';


import apiClient from '../../apiClient';

const SORT_OPTIONS = [
  '추천순',
  '낮은가격순',
  '높은가격순',
  '판매량순',
  '할인율순',
  '신상품순',
];

function Family() {
  // 카테고리 탭 (기본값: 2 - 기저귀/물티슈)
  const [categoryTab, setCategoryTab] = useState(2);

  // PC 상품 열 개수 (기본값: 3열, 선택 가능: 3열 / 4열)
  const [columnCount, setColumnCount] = useState(3);

  // 왼쪽 필터에서 선택된 세부 옵션 목록
  const [selectedFilters, setSelectedFilters] = useState([]);

  // 정렬 드롭다운 상태
  const [sortOption, setSortOption] = useState('추천순');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const tabRef = useRef(null);
  const sortWrapRef = useRef(null);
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

  // 정렬 드롭다운 바깥 클릭 시 닫기
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (sortWrapRef.current && !sortWrapRef.current.contains(e.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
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
    setSelectedFilters([]);
  };

  // 필터 세부 옵션 선택/해제 토글
  const handleToggleFilter = (filterItem) => {
    setSelectedFilters((prev) => {
      if (filterItem.id === 'price-range') {
        const withoutPrice = prev.filter((item) => item.id !== 'price-range');
        return [...withoutPrice, filterItem];
      }

      const exists = prev.some((item) => item.id === filterItem.id);
      if (exists) {
        return prev.filter((item) => item.id !== filterItem.id);
      }
      return [...prev, filterItem];
    });
  };

  // 상단 칩 X 버튼 클릭 시 개별 해제
  const handleRemoveFilter = (id) => {
    setSelectedFilters((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectSort = (e, option) => {
    e.preventDefault();
    setSortOption(option);
    setIsSortOpen(false);
  };

  const categories = [
    { id: 1, name: '전체', breadcrumb: '전체' },
    { id: 2, name: '기저귀/물티슈', breadcrumb: '기저귀/물티슈' },
    { id: 3, name: '스킨케어/목욕/위생용품', breadcrumb: '스킨케어/목욕/위생용품' },
    { id: 4, name: '수유/이유용품/식기', breadcrumb: '수유/이유용품/식기' },
    { id: 5, name: '유모차/카시트/출산용품', breadcrumb: '유모차/카시트/출산용품' },
    { id: 6, name: '매트/실내용품/가구', breadcrumb: '매트/실내용품/가구' },
    { id: 7, name: '신생아/유아패션', breadcrumb: '신생아/유아패션' },
    { id: 8, name: '아동/주니어패션', breadcrumb: '아동/주니어패션' },
    { id: 9, name: '신발/가방/지갑', breadcrumb: '신발/가방/지갑' },
    { id: 10, name: '모자/장갑/기타잡화', breadcrumb: '모자/장갑/기타잡화' },
    { id: 11, name: '블록/작동완구', breadcrumb: '블록/작동완구' },
    { id: 12, name: '승용/스포츠/물놀이완구', breadcrumb: '승용/스포츠/물놀이완구' },
    { id: 13, name: '학습/교육완구', breadcrumb: '학습/교육완구' },
    { id: 14, name: '유아장난감', breadcrumb: '유아장난감' },
    { id: 15, name: '역할놀이/인형/피규어', breadcrumb: '역할놀이/인형/피규어' }
  ];

  const currentCategory =
    categories.find((item) => item.id === categoryTab) || categories[0];


  
  // DB에서 불러온 상품 데이터
  const [products, setProducts] = useState([]);

  // 상품 목록 조회
  const loadData = () => {
    apiClient.get('/api/product/family')

      .then(res => {
        setProducts(res.data);
        console.log('상품 조회 성공:', res.data);
      })

      .catch(err => {
        console.log('상품 조회 실패:', err);
      });
  };

  // 페이지 최초 렌더링 시 상품 조회
  useEffect(() => {
    loadData();
  }, []);


  // 상품 필터링
  const filteredProducts = products.filter((item) => {

    // 선택된 필터를 종류별로 분리
    const brands = selectedFilters.filter(
      f => f.group === '브랜드'
    );

    const priceRange = selectedFilters.find(
      f => f.group === '가격'
    );

    const stages = selectedFilters.filter(
      f => f.group === '단계/크기'
    );

    const types = selectedFilters.filter(
      f => f.group === '형태'
    );

    const genders = selectedFilters.filter(
      f => f.group === '성별'
    );

    // 브랜드 조건
    const matchBrand =
      brands.length === 0 ||
      brands.some(f => f.label === item.brand);

    // 가격 조건
    const matchPrice =
      !priceRange ||
      (
        Number(item.price) >= priceRange.min &&
        Number(item.price) <= priceRange.max
      );

    // 단계/크기 조건
    const matchStage =
      stages.length === 0 ||
      stages.some(f => item.name.includes(f.label));

    // 형태 조건
    const matchType =
      types.length === 0 ||
      types.some(f => item.name.includes(f.label));

    // 성별 조건
    const matchGender =
      genders.length === 0 ||
      genders.some(f => item.name.includes(f.label));

    // 모든 조건을 만족하는 상품만 반환
    return (
      matchBrand &&
      matchPrice &&
      matchStage &&
      matchType &&
      matchGender
    );
  });

  // 상품 정렬
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {

      case '낮은가격순':
        return Number(a.price) - Number(b.price);

      case '높은가격순':
        return Number(b.price) - Number(a.price);

      case '할인율순':
        return Number(b.discount_rate) - Number(a.discount_rate);

      // 신상품순 추가
      case '신상품순':
        return new Date(b.create_date) - new Date(a.create_date)
          || b.id - a.id;

      // 판매량순 추가
      case '판매량순':
        return Number(b.sales_count) - Number(a.sales_count);

      default:
        return 0;
    }
  });

  const navigate = useNavigate();

  // 상품 상세 페이지 이동
  const handleProductClick = (id) => {
    navigate(`/sub/product_detail_baby/${id}`);
  };
      
  return (
    <>
      <main>
        <section className="section_wrap family_page">
          {/* 상단 */}
          <article className='family_wrap top'>
            <div className='title_wrap'>
              <h2 className='section_title'>패밀리</h2>
              <div className='category_path_box'>
                <div className='path'>
                  <ul className='path_list'>
                    <li className='list_item'><a href="#none" title="">패밀리</a></li>
                    <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
                    <li className='list_item'><a href="#none" title="">유아용품</a></li>
                    <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
                    <li className='list_item on'>
                      <a href="#none" title="">{currentCategory.breadcrumb}</a>
                    </li>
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
          <article className="family_wrap bottom">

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
              <ProductFilter
                category="family"
                categoryTab={categoryTab}
                selectedFilters={selectedFilters}
                onToggleFilter={handleToggleFilter}
              />

              <div className="bottom_R">
                {/* 공통 - 선택된 필터 칩 + 위쪽 버튼 */}
                <div className="filter_btn">
                  {selectedFilters.length > 0 && (
                    <div className="selected_filter_list">
                      {selectedFilters.map((item) => (
                        <span key={item.id} className="selected_filter_chip">
                          {item.label}
                          <button
                            type="button"
                            onClick={() => handleRemoveFilter(item.id)}
                            aria-label={`${item.label} 해제`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="sort_layout_btns">
                    <div className={`select_btn_wrap ${isSortOpen ? 'active' : ''}`} ref={sortWrapRef}>
                      <button
                        type="button"
                        className="select_btn"
                        onClick={() => setIsSortOpen((prev) => !prev)}
                        aria-expanded={isSortOpen}
                      >
                        {sortOption}
                        <span className='down_arrow'>
                          <img src={Down} alt="아래화살표 아이콘" />
                        </span>
                      </button>
                      {isSortOpen && (
                        <div className='select_btn_choice_wrap'>
                          <ul className='choice_list'>
                            {SORT_OPTIONS.map((option) => (
                              <li
                                key={option}
                                className={`list_item ${
                                  sortOption === option ? 'selected' : ''
                                }`}
                              >
                                <a
                                  href="#none"
                                  title={option}
                                  onClick={(e) => handleSelectSort(e, option)}
                                >
                                  {option}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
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
                </div>

                {/* 카테고리별 컨텐츠 */}
                <div className="category_content">

                  {/* 1. 전체 */}
                  {categoryTab === 1 && (
                    <div className="category_all">
                      <p>전체</p>
                    </div>
                  )}

                          {/* 2. 기저귀/물티슈 */}
                  {categoryTab === 2 && (
                    <div className="category_diaper">
                      <ul className={`product_list column${columnCount}`}>
                        {sortedProducts.map((item) => (
                          <li key={item.id} className="product_list_item">

                            {/* 상품 이미지 영역 */}
                            <div className="img_box">

                              {Number(item.rocket_delivery) === 1 && (
                                <span className="rocket_badge">
                                  <img src={rocket} alt="로켓배송" />
                                </span>
                              )}

                              <button
                                type="button"
                                className="cart_btn"
                                aria-label="장바구니 담기"
                              >
                                <img src={cart} alt="장바구니 담기" />
                              </button>

                              {/* 상품 썸네일 */}
                              <img
                                src={`${process.env.PUBLIC_URL}/images/product_list/${item.image}`}
                                alt={item.name}
                                onClick={() => handleProductClick(item.id)}
                              />

                              {/* 할인율 */}
                              {Number(item.discount_rate) > 0 && (
                                <strong className="discount_badge">
                                  {item.discount_rate}
                                  <span className="percent">%</span>
                                </strong>
                              )}

                            </div>

                            {/* 상품 정보 영역 */}
                            <div className="text_box">

                              <div className="info_box top">

                                {/* 상품명 */}
                                <p className="txt_p"
                                onClick={() => handleProductClick(item.id)}>
                                  {item.name}
                                  
                                </p>

                                {/* 정상가 */}
                                {Number(item.original_price) > 0 && (
                                  <span className="price cost">
                                    {Number(item.original_price).toLocaleString()}원
                                  </span>
                                )}

                              </div>

                              <div className="info_box bottom">

                                {/* 별점 및 리뷰 수 */}
                                <div className="txt_p">
                                  {item.review_count > 0 ? (
                                    <>
                                      <img src={star} alt="별점아이콘" />

                                      <span className="rating_score">
                                        {Number(item.rating).toFixed(1)}
                                      </span>

                                      <span className="review_count">
                                        ({Number(item.review_count).toLocaleString()})
                                      </span>
                                    </>
                                  ) : (
                                    <span className="review_count">
                                      리뷰 없음
                                    </span>
                                  )}
                                </div>

                                {/* 판매가 */}
                                <div className="price_info">
                                  <strong className="price discount">
                                    {Number(item.price).toLocaleString()}
                                    <span className="price_won">원</span>
                                  </strong>
                                </div>

                              </div>

                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </article>
        </section>
      </main>
    </>
  );
}

export default Family;

