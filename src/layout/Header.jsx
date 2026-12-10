import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import logoImg from '../assets/images/logo.svg';
import allMenu from '../assets/images/all_menu.svg';
import SearCh from '../assets/images/search_icon.svg';
import { GnbSubMenus } from '../components/data/GnbSubData';
import promoBannerImg1 from '../components/images/main/promotion_banner_img01.jpg';
import promoBannerImg2 from '../components/images/main/promotion_banner_img02.jpg';
import promoBannerImg3 from '../components/images/main/promotion_banner_img03.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const promoBanners = [
  {
    id: 'promo-1',
    path: '/event/1',
    img: promoBannerImg1,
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

const recommendedTags = [
  '# 순면 기저귀',
  '# 전지 분유',
  '# 놀이 매트',
  '# 유아 젖병',
  '# 세척 채소',
  '# 피로 회복제',
  '# 간편 밀키트',
  '# 대용량',
  '# 무선 충전기',
];

function Header() {
  const [isGnbOpen, setIsGnbOpen] = useState(false);
  const [megaTop, setMegaTop] = useState(210);
  const gnbListRef = useRef(null);
  const megaInnerRef = useRef(null);

  // 검색창 드롭다운 상태 및 데이터
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [recentKeywords, setRecentKeywords] = useState([
    'TXTTXTTXTTXT',
    'TXTTXTTXTTXT',
    'TXTTXTTXTTXT',
  ]);
  const searchWrapRef = useRef(null);

  const updateMegaTop = () => {
    if (!gnbListRef.current) return;
    const { bottom } = gnbListRef.current.getBoundingClientRect();
    setMegaTop(Math.round(bottom));
  };

  useEffect(() => {
    if (!isGnbOpen) return;

    updateMegaTop();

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
      setIsSearchOpen(false);
    };

    const handleResize = () => {
      updateMegaTop();
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isGnbOpen]);

  // 검색 영역 바깥 클릭 시 드롭다운 닫기
  useEffect(() => {
    if (!isSearchOpen) return;

    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen]);

  const addRecentKeyword = (word) => {
    const trimmed = word.trim();
    if (!trimmed) return;
    setRecentKeywords((prev) => [trimmed, ...prev.filter((item) => item !== trimmed)]);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchKeyword.trim()) return;
    addRecentKeyword(searchKeyword);
    setSearchKeyword('');
    setIsSearchOpen(false);
  };

  const handleDeleteKeyword = (indexToRemove) => {
    setRecentKeywords((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleClearAllKeywords = () => {
    setRecentKeywords([]);
  };

  const handleTagClick = (tagText) => {
    const cleanWord = tagText.replace(/^#\s*/, '');
    setSearchKeyword(cleanWord);
    addRecentKeyword(cleanWord);
    setIsSearchOpen(false);
  };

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
            onMouseEnter={() => {
              if (!isSearchOpen) {
                updateMegaTop();
                setIsGnbOpen(true);
              }
            }}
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

            {isGnbOpen && !isSearchOpen && (
              <div
                className="gnb_mega_menu_wrap"
                style={{ top: `${megaTop + 16}px` }}
              >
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
                        modules={[Autoplay]}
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

        <div ref={searchWrapRef} className="search_area">
          <form className="search_box" onSubmit={handleSearchSubmit}>
            <input
              className="search_input"
              type="text"
              name=""
              id=""
              value={searchKeyword}
              placeholder="검색어를 입력해주세요"
              onFocus={() => {
                setIsGnbOpen(false);
                setIsSearchOpen(true);
              }}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
            <button type="submit" className="search_btn" aria-label="검색">
              <img src={SearCh} alt="" />
            </button>
          </form>

          {isSearchOpen && (
            <div className="search_dropdown">
              <div className="search_dropdown_body">
                <div className="recent_search_box">
                  <h3 className="recent_search_title">최근 검색어</h3>
                  {recentKeywords.length > 0 ? (
                    <ul className="recent_search_list">
                      {recentKeywords.map((word, idx) => (
                        <li key={`${word}-${idx}`}>
                          <button
                            type="button"
                            className="recent_keyword_btn"
                            onClick={() => {
                              setSearchKeyword(word);
                              setIsSearchOpen(false);
                            }}
                          >
                            {word}
                          </button>
                          <button
                            type="button"
                            className="recent_delete_btn"
                            aria-label={`${word} 삭제`}
                            onClick={() => handleDeleteKeyword(idx)}
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="recent_empty_text">최근 검색어가 없습니다.</p>
                  )}
                </div>

                <div className="recommend_tag_box">
                  <ul className="recommend_tag_list">
                    {recommendedTags.map((tag) => (
                      <li key={tag}>
                        <button
                          type="button"
                          className="recommend_tag_btn"
                          onClick={() => handleTagClick(tag)}
                        >
                          {tag}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="search_dropdown_footer">
                <button
                  type="button"
                  className="search_clear_all_btn"
                  onClick={handleClearAllKeywords}
                >
                  전체 삭제
                </button>
                <button
                  type="button"
                  className="search_close_btn"
                  onClick={() => setIsSearchOpen(false)}
                >
                  닫기
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
