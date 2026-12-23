import { hasDiscount } from '../pricing';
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
import {useCustomerAuth} from "../../context/CustomerAuthContext";

const SORT_OPTIONS = [
  '추천순',
  '낮은가격순',
  '높은가격순',
  '판매량순',
  '할인율순',
  '신상품순',
];

const isRatingFilter = name => /(평점|별점|rating)/i.test(name || '');


const matchesRatingOption = (rating, label) => {
  const numbers = (String(label).match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (numbers.length >= 2 && /~|～|〜|부터.*까지|[-–—]/.test(label)) {
    return rating >= numbers[0] && rating < numbers[1];
  }
  if (numbers.length !== 1) return false;
  if (/이상|부터|>=|≥/.test(label)) {
    return /초과|(^|[^<])>(?![=])/.test(label) ? rating > numbers[0] : rating >= numbers[0];
  }
  if (/이하|미만|<=|≤/.test(label)) {
    return /미만|(^|[^>])<(?![=])/.test(label) ? rating < numbers[0] : rating <= numbers[0];
  }
  return rating === numbers[0];
};

function Family() {
  const [categories, setCategories] = useState([]);
  const [categoryTab, setCategoryTab] = useState(0);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);
  const [categoryError, setCategoryError] = useState('');
  const [productError, setProductError] = useState('');
  const [filterError, setFilterError] = useState('');
  const {loading, isLoggedIn,user} = useCustomerAuth();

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
      console.log('user : ',user);
      console.log('isLoggedIn : ',isLoggedIn);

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
    setCategoryTab(Number(id));
    setSelectedFilters([]);
  };

  // 필터 세부 옵션 선택/해제 토글
  const handleToggleFilter = (filterItem) => {
    setSelectedFilters((prev) => {
      if (filterItem.id === 'price-range') {
        const withoutPrice = prev.filter((item) => item.id !== 'price-range');
        return [...withoutPrice, filterItem];
      }

      if (filterItem.filterType === 'RADIO') {
        const withoutGroup = prev.filter(item => item.group !== filterItem.group);
        const wasSelected = prev.some(item => item.id === filterItem.id);
        return wasSelected ? withoutGroup : [...withoutGroup, filterItem];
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

  useEffect(() => {
    const controller = new AbortController();
    apiClient.get('/api/product/family/categories', { signal: controller.signal })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('카테고리 응답 형식이 올바르지 않습니다.');
        setCategories([{ id: 0, name: '전체', breadcrumb: '전체', parentName: '유아용품' }, ...data.map(item => ({
          id: Number(item.id),
          name: item.name,
          breadcrumb: item.name,
          parentName: item.parent_name,
        }))]);
        setCategoryError('');
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error('패밀리 카테고리 조회 실패', error);
        setCategoryError(error.response?.data?.message || '카테고리를 불러오지 못했습니다.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingCategories(false);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (isLoadingCategories || categoryError) return undefined;
    const controller = new AbortController();
    setIsLoadingProducts(true);
    setProductError('');
    apiClient.get('/api/product/family', {
      params: { categoryId: categoryTab || 0 },
      signal: controller.signal,
    })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('상품 목록 응답 형식이 올바르지 않습니다.');
        setProducts(data);
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error('패밀리 상품 조회 실패', error);
        setProductError(error.response?.data?.message || '상품을 불러오지 못했습니다.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingProducts(false);
      });
    return () => controller.abort();
  }, [categoryTab, isLoadingCategories, categoryError]);

  useEffect(() => {
    if (isLoadingCategories || categoryError) return undefined;
    const controller = new AbortController();
    setIsLoadingFilters(true);
    setFilterError('');
    apiClient.get('/api/product/family/filters', {
      params: { categoryId: categoryTab || 0 },
      signal: controller.signal,
    })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('필터 응답 형식이 올바르지 않습니다.');
        setFilters(data);
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error('패밀리 필터 조회 실패', error);
        setFilterError(error.response?.data?.message || '필터를 불러오지 못했습니다.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingFilters(false);
      });
    return () => controller.abort();
  }, [categoryTab, isLoadingCategories, categoryError]);

  const currentCategory = categories.find(item => item.id === categoryTab);

  const filteredProducts = products.filter((item) => {
    const priceRange = selectedFilters.find(filter => filter.id === 'price-range');
    if (priceRange && (Number(item.price) < priceRange.min || Number(item.price) > priceRange.max)) return false;

    const selectedByFilter = new Map();
    selectedFilters
      .filter(filter => filter.filterId)
      .forEach(filter => {
        if (!selectedByFilter.has(filter.filterId)) selectedByFilter.set(filter.filterId, []);
        selectedByFilter.get(filter.filterId).push(filter);
      });

    return Array.from(selectedByFilter.entries()).every(([filterId, selections]) => {
      if (isRatingFilter(selections[0].group)) {
        const rating = Number(item.rating) || 0;
        return selections.some(selection => matchesRatingOption(rating, selection.label));
      }

      return (item.filter_values || []).some(filterValue => (
        Number(filterValue.id) === Number(filterId)
        && selections.some(selection => Number(selection.optionId) === Number(filterValue.option_id))
      ));
    });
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
    navigate(`/sub/productDetail/${id}`);
  };

  const handleCartAdd = (id) => {

  }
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
                    <li className='list_item'><a href="#none" title="">{currentCategory?.parentName || '유아용품'}</a></li>
                    <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
                    <li className='list_item on'>
                      <a href="#none" title="">{currentCategory?.breadcrumb || '전체'}</a>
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
            <div ref={tabRef} onScroll={updateScrollMask} className={`category_tab ${!isAtStart ? 'has-left-fade' : ''} ${ !isAtEnd ? 'has-right-fade' : ''}`} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUpOrLeave} onMouseLeave={handleMouseUpOrLeave}>
              {isLoadingCategories ? (
                <p className="category_tab_message">카테고리를 불러오는 중입니다.</p>
              ) : categoryError ? (
                <p className="category_tab_message">{categoryError}</p>
              ) : (
                categories.map((item) => (
                <button type="button" key={item.id} className={`category_btn ${categoryTab === item.id ? 'active' : ''}`} onClick={() => handleClick(item.id)} aria-pressed={categoryTab === item.id}>
                  {item.name}
                </button>
                ))
              )}
            </div>

            <div className="bottom_main">
              {/* 공통 - 필터 */}
              <ProductFilter
                filters={filters}
                isLoading={isLoadingFilters}
                error={filterError}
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
                          <button type="button" onClick={() => handleRemoveFilter(item.id)} aria-label={`${item.label} 해제`}>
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

                <div className="category_diaper">
                  {isLoadingProducts ? (
                    <div className="product_list_state" role="status">
                      <span className="product_list_state_icon" aria-hidden="true">…</span>
                      <p>상품을 불러오는 중입니다.</p>
                    </div>
                  ) : productError ? (
                    <div className="product_list_state" role="alert">
                      <span className="product_list_state_icon" aria-hidden="true">!</span>
                      <p>{productError}</p>
                    </div>
                  ) : sortedProducts.length === 0 ? (
                    <div className="product_list_state" role="status">
                      <span className="product_list_state_icon" aria-hidden="true">
                        <svg viewBox="0 0 48 48" focusable="false">
                          <path d="M8 17h32l-3 23H11L8 17Z" />
                          <path d="m17 17 7-10 7 10M17 25v8m7-8v8m7-8v8" />
                        </svg>
                      </span>
                      <h3>{selectedFilters.length ? '조건에 맞는 상품이 없습니다.' : '등록된 상품이 없습니다.'}</h3>
                      <p>
                        {selectedFilters.length
                          ? '선택한 필터를 변경하거나 해제해 보세요.'
                          : '이 카테고리에는 아직 판매 중인 상품이 없습니다.'}
                      </p>
                      {selectedFilters.length > 0 && (
                        <button type="button" onClick={() => setSelectedFilters([])}>
                          필터 초기화
                        </button>
                      )}
                    </div>
                  ) : (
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

                              <button type="button" className="cart_btn" aria-label="장바구니 담기" onClick={()=> handleCartAdd(item.id)} >
                                <img src={cart} alt="장바구니 담기" />
                              </button>

                              {/* 상품 썸네일 */}
                              <img
                                src={item.image}
                                alt={item.name}
                                onClick={() => handleProductClick(item.id)}
                              />

                              {/* 할인율 */}
                              {hasDiscount(item.original_price, item.price) && Number(item.discount_rate) > 0 && (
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
                                {hasDiscount(item.original_price, item.price) && (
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
                  )}
                </div>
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
