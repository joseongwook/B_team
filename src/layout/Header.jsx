import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import logoImg from '../assets/images/logo.svg';
import allMenu from '../assets/images/all_menu.svg';
import SearCh from '../assets/images/search_icon.svg';
import { GnbSubMenus } from '../components/data/GnbSubData';
import promoBannerImg1 from '../components/images/main/promotion_banner_img01.jpg'
import promoBannerImg2 from '../components/images/main/promotion_banner_img02.jpg'
import promoBannerImg3 from '../components/images/main/promotion_banner_img03.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
const promoBanners = [
  {
    id: 'promo-1',
    path: '/event/1',
    img: promoBannerImg1, // 실제 이미지 import 변수로 변경
    alt: '추천 기획전 1',
  },
  {
    id: 'promo-2',
    path: '/event/2',
    img: promoBannerImg2,
    alt: '추천 기획전 2',
  },
  {
    id: 'promo-3',
    path: '/event/3',
    img: promoBannerImg3,
    alt: '추천 기획전 3',
  },
];
function Header() {
  const [isGnbOpen, setIsGnbOpen] = useState(false);
  const gnbListRef = useRef(null);
  const megaInnerRef = useRef(null);

  useEffect(() => {
    if (!isGnbOpen) return;

    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      const gnbEl = gnbListRef.current;
      const megaEl = megaInnerRef.current;

      if (!gnbEl || !megaEl) return;

      const gnbRect = gnbEl.getBoundingClientRect();
      const megaRect = megaEl.getBoundingClientRect();

      const inGnb =
        x >= gnbRect.left &&
        x <= gnbRect.right &&
        y >= gnbRect.top &&
        y <= gnbRect.bottom;

      const inMega =
        x >= megaRect.left &&
        x <= megaRect.right &&
        y >= megaRect.top &&
        y <= megaRect.bottom;

      const inBridge =
        x >= Math.min(gnbRect.left, megaRect.left) &&
        x <= Math.max(gnbRect.right, megaRect.right) &&
        y >= gnbRect.bottom &&
        y <= megaRect.top;

      if (!inGnb && !inMega && !inBridge) {
        setIsGnbOpen(false);
      }
    };

    const handleScroll = () => {
      setIsGnbOpen(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isGnbOpen]);

  return (
    <header className="header">
      <nav className="lnb_area">
        <ul className="lnb_list">
          <li><Link to='/login'>LOGIN</Link></li>
          <li className='line'></li>
          <li><Link to='/signup'>JOIN</Link></li>
          <li className='line'></li>
          <li><Link to='/business'>BUSINESS</Link></li>
          <li className='line'></li>
          <li><Link to='/sub/cscenter'>HELP</Link></li>
        </ul>
      </nav>

      <div className="logo_area">
        <h1>
          <Link to='/'>
            <img src={logoImg} alt="사이트로고" />
          </Link>
        </h1>
      </div>

      <nav className="all_menu_wrap">
        <div className="all_menu_area">
          <div className="all_menu">
            <img src={allMenu} alt="전체메뉴" />전체보기
          </div>

          <div
            ref={gnbListRef}
            className="gnb_list_wrap"
            onMouseEnter={() => setIsGnbOpen(true)}
          >
            <ul className="gnb_list">
              {GnbSubMenus.map((menu) => (
                <li key={menu.id}>
                  <Link to={menu.path} onClick={() => setIsGnbOpen(false)}>
                    {menu.title}
                  </Link>
                </li>
              ))}
            </ul>

            {isGnbOpen && (
              <div className="gnb_mega_menu_wrap">
                <div ref={megaInnerRef} className="gnb_mega_inner">
                  <div className="gnb_mega_content">
                    <div className="gnb_mega_wrap">
                      {GnbSubMenus.map((menu) => (
                        <ul className="gnb_sub_item" key={menu.id}>
                          {menu.subItems.map((sub, i) => (
                            <li key={`${menu.id}-${i}`}>
                              <Link
                                to={sub.path}
                                onClick={() => setIsGnbOpen(false)}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>

                    <div className="gnb_mega_banner">
                      <Swiper
                        className="gnb_promo_swiper"
                        modules={[Autoplay,]}
                        slidesPerView={1}
                        loop={promoBanners.length > 1}
                        autoplay={{
                          delay: 2500,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }}
                      >
                        {promoBanners.map((banner) => (
                          <SwiperSlide key={banner.id}>
                            <Link
                              to={banner.path}
                              onClick={() => setIsGnbOpen(false)}
                            >
                              <img src={banner.img} alt={banner.alt} />
                            </Link>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        <div className="search_area">
          <form className="search_box">
            <input
              className="search_input"
              type="text"
              name=""
              id=""
              placeholder="검색어를 입력해주세요"
            />
            <button type="submit" className="search_btn" aria-label="검색">
              <img src={SearCh} alt="" />
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
}

export default Header;
