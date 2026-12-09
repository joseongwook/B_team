import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import CsCenter from '../assets/images/cs_center.svg';
import Mainslidearrowright from '../components/images/main/main_slide_arrow_right.png';
import Mainslidearrowleft from '../components/images/main/main_slide_arrow_left.png';
import PauseImg from '../components/images/main/main_slide_pause.png';
import PlayImg from '../components/images/main/main_slide_play.png';
import 'swiper/css';

import {
  INITIAL_RECENT_ITEMS,
  DEMO_RECENT_ITEMS,
  FREQUENT_ITEMS,
} from '../components/data/QuickData';

function Quickbar({ isLoggedIn = false, onRequireLogin }) {
  const swiperRef = useRef(null);

  // 'recent' | 'frequent'
  const [activeTab, setActiveTab] = useState('recent');

  // [A] 디폴트("최근본상품이 없습니다") 볼 때 아래 줄 주석 해제
  // const [recentItems, setRecentItems] = useState(INITIAL_RECENT_ITEMS);

  // [B] 스와이퍼 동작 테스트할 때 아래 줄 주석 해제
  const [recentItems, setRecentItems] = useState(DEMO_RECENT_ITEMS);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const currentItems = activeTab === 'recent' ? recentItems : isLoggedIn ? FREQUENT_ITEMS : [];
  const currentItem = currentItems[activeSlideIndex] || null;

  const handleAddRecentItem = (product) => {
    if (!product) return;
    setRecentItems((prev) => {
      const filtered = prev.filter((item) => item.id !== product.id);
      return [product, ...filtered];
    });
    setActiveTab('recent');
    setActiveSlideIndex(0);
  };

  const handleTabClick = (tabKey) => {
    if (tabKey === 'frequent' && !isLoggedIn) {
      if (typeof onRequireLogin === 'function') {
        onRequireLogin();
      } else {
        alert('자주 산 상품은 로그인 후 이용할 수 있습니다.');
      }
      return;
    }

    setActiveTab(tabKey);
    setActiveSlideIndex(0);
    setIsPlaying(true);

    if (swiperRef.current) {
      swiperRef.current.slideTo(0);
      swiperRef.current.autoplay?.start();
    }
  };

  const handleToggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) return;

    if (isPlaying) {
      swiper.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiper.autoplay.start();
      setIsPlaying(true);
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className='quick_menu_wrap' aria-label='퀵메뉴'>
      <div className='quick_menu_box'>
        <ul className='quick_tab_list'>
          <li
            className={`quick_tab_item ${activeTab === 'recent' ? 'active' : ''}`}
            onClick={() => handleTabClick('recent')}
          >
            <button type='button' className='quick_tab_btn'>
              최근 본<span className='recent_count'>({recentItems.length})</span>
            </button>
          </li>

          <li
            className={`quick_tab_item ${activeTab === 'frequent' ? 'active' : ''} ${
              !isLoggedIn ? 'locked' : ''
            }`}
            onClick={() => handleTabClick('frequent')}
          >
            <button
              type='button'
              className='quick_tab_btn'
              aria-disabled={!isLoggedIn}
            >
              자주 산
            </button>
          </li>
        </ul>

        {activeTab === 'recent' && recentItems.length === 0 ? (
          <div className='quick_empty_box'>
            <p className='quick_empty_txt'>최근본상품이 없습니다</p>
          </div>
        ) : (
          currentItems.length > 0 && (
            <div className='quick_slide_area'>
              <Swiper
                key={`${activeTab}-${currentItems.length}`}
                modules={[Autoplay]}
                slidesPerView={1}
                loop={currentItems.length > 1}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setActiveSlideIndex(swiper.realIndex);
                }}
                className='quick_product_slide'
              >
                {currentItems.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className='quick_img_box'>
                      <img src={item.img} alt={item.alt} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {currentItems.length > 1 && (
                <div className='quick_control_wrap'>
                  <div
                    className='quick_prev'
                    onClick={() => swiperRef.current?.slidePrev()}
                  >
                    <img src={Mainslidearrowleft} alt='이전버튼' />
                  </div>
                  <div className='quick_toggle' onClick={handleToggleAutoplay}>
                    {isPlaying ? (
                      <img src={PauseImg} alt='일시정지' />
                    ) : (
                      <img src={PlayImg} alt='재생' />
                    )}
                  </div>
                  <div
                    className='quick_next'
                    onClick={() => swiperRef.current?.slideNext()}
                  >
                    <img src={Mainslidearrowright} alt='다음버튼' />
                  </div>
                </div>
              )}

              {currentItem && (
                <div className='quick_info_box'>
                  <p className='quick_prd_title'>
                    {currentItem.title[0]}
                    {currentItem.title[1] && (
                      <>
                        <br />
                        {currentItem.title[1]}
                      </>
                    )}
                  </p>
                  <strong className='quick_prd_price'>
                    {currentItem.price}
                    <span className='won'>원</span>
                  </strong>
                </div>
              )}
            </div>
          )
        )}

        <Link to='/sub/cscenter' className='quick_cs_btn'>
          <span className='cs_icon' aria-hidden='true'>
            <img src={CsCenter} alt='고객센터 아이콘' />
          </span>
        </Link>
      </div>

      <button type='button' className='quick_top_btn' onClick={handleScrollTop}>
        TOP
      </button>
    </aside>
  );
}

export default Quickbar;
