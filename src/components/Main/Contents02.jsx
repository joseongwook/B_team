import React, { useState } from 'react';
import { Link } from 'react-router';
import { INITIAL_SALE_TABS, SALE_ICONS } from '../data/SaleData';

// 이동할 상세 페이지 경로
const TARGET_PATH = '/sub/product_detail_food';

function Contents02() {
  const [saleTabs] = useState(INITIAL_SALE_TABS);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = saleTabs[activeIndex];

  // 두 번째 탭인지 확인
  const isTargetTab = activeIndex === 1;

  // 두 번째 탭이면 Link, 나머지는 div
  const ProductWrapper = isTargetTab ? Link : 'div';

  return (
    <>
      <section className='section_wrap contents02'>
<<<<<<< HEAD
        <article className='content_wrap inner'>
=======
        <article className='content_wrap'>

>>>>>>> df22c8eba23e7fd185483048a85bccdebc2bb6c7
          <div className='title_wrap'>
            <h2 className='section_title'>지금 세일 중이에요</h2>
            <p className='txt_p'>
              카테고리별 인기 상품을 지금 가장 합리적인 특가로 만나보세요!
            </p>
          </div>

          {/* 탭 메뉴 */}
          <div className='tab_wrap'>
            <ul className='tab_list'>
              {saleTabs.map((tab, idx) => (
                <li
                  key={tab.id}
                  className={`tab_item ${tab.id} ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {tab.label}
                </li>
              ))}
            </ul>
          </div>

          {/* 탭 콘텐츠 */}
          <div className={`tab_content ${currentTab.id} active`}>
            <ul className='product_list'>

              {currentTab.items.map((item) => (
                <li key={item.id} className='product_list_item'>

                  {/* 두 번째 탭에만 상세 페이지 링크 연결 */}
                  <ProductWrapper
                    className='product_inner'
                    {...(isTargetTab ? { to: TARGET_PATH } : {})}
                  >

                    <div className='img_box'>
                      <span className='rocket_badge'>
                        <img
                          src={SALE_ICONS.rocket}
                          alt='로켓프레시'
                        />
                      </span>

                      <img src={item.img} alt={item.alt} />

                      <strong className='discount_badge'>
                        {item.discount}
                        <span className='percent'>%</span>
                      </strong>
                    </div>

                    <div className='text_box'>
                      <div className='info_box top'>
                        <p className='txt_p'>
                          {item.title[0]}
                          {item.title[1] && (
                            <>
                              <br />
                              {item.title[1]}
                            </>
                          )}
                        </p>

                        <span className='price cost'>
                          {item.cost}
                        </span>
                      </div>

                      <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img
                            src={SALE_ICONS.star}
                            alt='별점아이콘'
                          />

                          <span className='rating_score'>
                            {item.rating}
                          </span>

                          <span className='review_count'>
                            {item.reviewCount}
                          </span>
                        </div>

                        <div className='price_info'>
                          <strong className='price discount'>
                            {item.discountPrice}
                            {' '}
                            <span className='price_won'>원</span>
                          </strong>
                        </div>
                      </div>
                    </div>

                  </ProductWrapper>

                </li>
              ))}

            </ul>

            <button className='button more_btn'>
              {currentTab.moreText}
              {' '}
              <i className='fa-solid fa-chevron-right right_arrow'></i>
            </button>

          </div>
        </article>
      </section>
    </>
  );
}

export default Contents02;