// [역할] 카테고리별 인기 상품을 표시합니다.
// [흐름] 선택된 탭 번호로 BestData에서 해당 분류의 목록을 찾습니다.

import { hasMainDiscount } from '../Common/pricing';
import React,{useState} from 'react'
import { Link } from 'react-router'
import { INITIAL_BEST_TABS, BEST_ICONS, getBestTabByIndex } from '../data/BestData';
import {Swiper, SwiperSlide} from 'swiper/react'
import {Pagination, Navigation, Autoplay, Scrollbar} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import slideArrowRight02 from '../images/main/main_slide_arrow_right02.png'
import slideArrowLeft02 from '../images/main/main_slide_arrow_left02.png'

function Contents05() {
  const [bestTabs] = useState(INITIAL_BEST_TABS);
  const [activeIndex, setActiveIndex] = useState(0);

  const currentTab = getBestTabByIndex(bestTabs, activeIndex);
  const slideItems = currentTab ? currentTab.items : [];
  return (
    <>
      <section className='section_wrap contents05'>
        <article className='title_wrap'>
          <h2 className='section_title'>카테고리 인기 상품</h2>
          <p className='txt_p'>지금 가장 사랑받는 카테고리별<br className='pc_hidden display_show_768'/> 베스트 아이템을 한자리에 모았어요.</p>
        </article>
        <article className='best_category_wrap inner'>
          <div className='category_tab left'>
            <ul className='category_tab_list display_none_768'>
              {bestTabs.map((tab, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li
                    key={tab.id}
                    className={`category_tab_menu ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <button
                      type='button'
                      className='category_tab_btn'
                      onClick={() => setActiveIndex(idx)}
                    >
                      {tab.label}
                    </button>

                    {isActive && (
                      <Link
                        to={tab.link}
                        className='more_link on'
                        onClick={(e) => e.stopPropagation()}
                      >
                        더보기 +
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className='m_category_wrap pc_hidden display_show_768'>
            <ul className='category_tab_list mobile_tab_list'>
              {bestTabs.map((tab, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li
                    key={tab.id}
                    className={`category_tab_menu ${isActive ? 'active' : ''}`}
                  >
                    <button
                      type='button'
                      className='category_tab_btn'
                      onClick={() => setActiveIndex(idx)}
                    >
                      {tab.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className='category_tab_content right'>
            <Swiper
              key={currentTab ? currentTab.id : 'best-default'}
              modules={[Navigation, Pagination, Scrollbar, Autoplay]}
              spaceBetween={32}
              slidesPerView={1.2}
              loop={slideItems.length > 3}
              navigation={{
                prevEl: '.contents05 .best_product_btn_wrap .slide_prev',
                nextEl: '.contents05 .best_product_btn_wrap .slide_next',
              }}
              autoplay={{ delay: 4500 }}
              pagination={{
                type: 'fraction',
                el: '.contents05 .best_product_btn_wrap .pagination_box',
              }}
              className='contents_slide05'
              breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 12,
              },
              1024: {
                slidesPerView: 2.5,
                spaceBetween: 14,
              },
              1360: {
                slidesPerView: 3.4,
                spaceBetween: 16,
              },
            }}
            >
              {slideItems.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className='best_product_list_item'>
                    <div className='img_box'>
                      <span className='rocket_badge'>
                        <img src={BEST_ICONS.rocket} alt='로켓프레시' />
                      </span>
                      <img src={item.img} alt={item.alt} />
                      {hasMainDiscount(item) && Number(item.discount) > 0 && (
                        <strong className='discount_badge'>
                          {item.discount}
                          <span className='percent'>%</span>
                        </strong>
                      )}
                    </div>

                    <div className='text_box'>
                      <div className='info_box top'>
                        <p className='txt_p'>
                          {item.title[0]}
                          <br />
                          {item.title[1]}
                        </p>
                        {hasMainDiscount(item) && <span className='price cost'>{item.cost}</span>}
                      </div>

                      <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={BEST_ICONS.star} alt='별점아이콘' />
                          <span className='rating_score'>{item.rating}</span>
                          <span className='review_count'>{item.reviewCount}</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>
                            {item.discountPrice} <span className='price_won'>원</span>
                          </strong>
                        </div>
                      </div>
                    </div>

                    <button className='button cart_btn'>
                      <img src={BEST_ICONS.cart} alt='카트아이콘' />
                      담기
                    </button>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className='best_product_btn_wrap'>
              <div className='slide_prev'>
                <img src={slideArrowLeft02} alt='이전버튼' />
              </div>
              <div className='pagination_box'></div>
              <div className='slide_next'>
                <img src={slideArrowRight02} alt='다음버튼' />
              </div>
            </div>
          </div>
        </article>
    </section>
    </>
  )
}

export default Contents05