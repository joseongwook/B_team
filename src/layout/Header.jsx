import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import logoImg from '../assets/images/logo.svg';
import allMenu from '../assets/images/all_menu.svg';
import SearCh from '../assets/images/search_icon.svg';
import { GnbSubMenus } from '../components/data/GnbSubData';
import promoBannerImg1 from '../components/images/main/promotion_banner_img01.jpg';
import promoBannerImg2 from '../components/images/main/promotion_banner_img02.jpg';
import promoBannerImg3 from '../components/images/main/promotion_banner_img03.jpg';
import promoBannerImg4 from '../components/images/main/promotion_banner_img04.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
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
  {
    id: 'promo-4',
    path: '/event/4',
    img: promoBannerImg4,
    alt: '추천 기획전 4',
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

// 각 1뎁스·2뎁스 카테고리에 맞춘 3뎁스 세분화 매핑
const CATEGORY_THIRD_DEPTH = {
  // 뷰티
  스킨케어: ['스킨/토너', '로션/에멀젼', '에센스/세럼', '크림', '선케어/미스트'],
  메이크업: ['베이스/프라이머', '쿠션/파운데이션', '립메이크업', '아이메이크업', '블러셔/쉐딩'],
  클렌징: ['클렌징폼/젤', '클렌징오일/밤', '클렌징워터/패드', '필링/스크럽'],
  향수: ['오드퍼퓸/오드뚜왈렛', '바디미스트', '고체향수', '디퓨저/룸스프레이'],
  네일: ['젤네일', '일반네일', '네일팁/스티커', '네일케어/리무버'],

  // 의류
  의류: ['여성', '남성', '상의', '하의', '아우터', '원피스/셋업', '언더웨어'],
  여성의류: ['블라우스/셔츠', '니트/가디건', '원피스', '팬츠/데님', '스커트', '아우터'],
  남성의류: ['티셔츠/맨투맨', '셔츠/남방', '니트/가디건', '슬랙스/팬츠', '자켓/코트'],

  // 잡화
  잡화: ['모자', '양말/스타킹', '장갑/머플러', '벨트', '액세서리/주얼리'],
  신발: ['운동화/스니커즈', '구두/로퍼', '부츠', '샌들/슬리퍼', '아동화'],
  가방: ['백팩', '크로스백', '토트/숄더백', '에코백', '지갑/파우치'],

  // 주방
  조리용구: ['프라이팬', '냄비/궁중팬', '도마/칼', '국자/뒤집개', '채반/믹싱볼'],
  식기: ['공기/대접', '접시/볼', '머그/컵/유리잔', '수저/커트러리', '홈세트'],
  주방수납: ['밀폐용기/반찬통', '양념통/오일병', '식기건조대', '선반/정리함'],
  주방잡화: ['행주/고무장갑', '앞치마', '주방세제/수세미', '호일/랩/지퍼백'],

  // 생활
  세탁용품: ['세탁세제', '섬유유연제', '표백제/얼룩제거', '빨래건조대/바구니'],
  청소용품: ['물티슈/청소포', '밀대/빗자루', '쓰레기봉투/휴지통', '배수구/욕실청소'],
  욕실용품: ['샴푸/트리트먼트', '바디워시', '치약/칫솔', '수건/바스매트'],
  생활잡화: ['건전지/멀티탭', '마스크/손소독제', '우산/양산', '휴지/티슈'],

  // 홈 인테리어
  침구: ['이불/이불커버', '매트리스/토퍼', '베개/베개커버', '패드/스프레드'],
  커튼: ['암막커튼', '쉬폰/레이스커튼', '블라인드', '커튼봉/부자재'],
  조명: ['단스탠드/장스탠드', '무드등/수유등', 'LED전구/조명기구'],
  홈데코: ['러그/카펫', '액자/포스터', '쿠션/방석', '조화/플랜트'],

  // 식품
  신선식품: ['과일', '채소/쌈채소', '정육/계란', '수산물/건어물'],
  가공식품: ['라면/면류', '통조림/레토르트', '소스/양념/오일', '밀키트/간편식'],
  건강식품: ['홍삼/인삼', '비타민/영양제', '유산균/프로바이오틱스', '건강즙/환'],
  음료: ['생수/탄산수', '커피/차', '주스/두유', '이온/에너지음료'],
  과자: ['비스킷/쿠키', '스낵/칩', '초콜릿/캔디', '젤리/푸딩'],

  // 건강 식품
  비타민: ['종합비타민', '비타민C/D', '비타민B군', '멀티비타민'],
  유산균: ['프로바이오틱스', '신바이오틱스', '키즈유산균', '여성유산균'],
  홍삼: ['홍삼스틱/액기스', '홍삼정/절편', '홍삼환/캡슐'],
  다이어트식품: ['단백질쉐이크', '체지방/식욕관리', '곤약/저칼로리간식'],

  // 가전
  생활가전: ['청소기', '가습기/제습기', '공기청정기', '다리미/스팀다리미'],
  주방가전: ['에어프라이어', '전기포트/커피머신', '믹서기/블렌더', '인덕션/전자레인지'],
  계절가전: ['전기장판/온수매트', '히터/온풍기', '선풍기/서큘레이터'],
  영상가전: ['TV', '빔프로젝터', '사운드바/스피커'],

  // 디지털
  컴퓨터: ['노트북', '데스크탑/모니터', '키보드/마우스', 'USB/외장하드'],
  모바일: ['스마트폰/태블릿', '보조배터리', '충전기/케이블', '케이스/보호필름'],
  카메라: ['디지털카메라', '액션캠/웹캠', '삼각대/짐벌', '메모리카드'],
  음향기기: ['무선이어폰', '헤드폰/헤드셋', '블루투스스피커', '마이크'],

  // 모빌리티
  '자동차 용품': ['차량용충전기/거치대', '세차/왁스용품', '블랙박스/내비게이션', '차량용방향제/매트'],
  오토바이: ['헬멧/보호장구', '오토바이용품/부품', '글러브/방풍커버'],
  전동킥보드: ['전동킥보드/자전거', '안전장구', '거치대/충전기'],

  // 취미
  '도서·음반·DVD': ['소설/에세이', '자기계발/경제경영', '만화/웹툰', '음반/LP/DVD'],
  '완구·문구·오피스': ['블록/조립완구', '보드게임/퍼즐', '노트/필기구', '파일/사무용품'],
  '스포츠·레저·헬스': ['요가/필라테스', '캠핑/등산용품', '골프/구기용품', '홈트/헬스용품'],

  // 패밀리
  '출산 용품': ['임산부용품', '산후조리/수유용품', '출산준비물세트', '신생아의류/속싸개'],
  '유아 용품': ['기저귀/물티슈', '젖병/이유식기', '유모차/카시트', '아기띠/보행기'],
  '반려동물 용품': ['사료/간식', '배변패드/모래', '장난감/스크래처', '이동장/의류'],

  // 쿠팡로켓
  로켓배송: ['생필품/주방', '뷰티/패션', '식품/간식', '유아/반려동물'],
  로켓프레시: ['당일/새벽과일·채소', '정육·수산·계란', '우유·유제품', '반찬·밀키트'],
  로켓직구: ['해외건강식품', '해외뷰티/향수', '해외디지털/가전', '해외패션/잡화'],
};

function getThirdDepthItems(subItem, fallbackPath) {
  const explicit = subItem.details || subItem.children || subItem.items;
  if (Array.isArray(explicit) && explicit.length > 0) {
    return explicit.map((item) =>
      typeof item === 'object' && item !== null
        ? { label: item.label, path: item.path || subItem.path || fallbackPath }
        : { label: item, path: subItem.path || fallbackPath }
    );
  }

  const labelText = (subItem.label || '').trim();

  if (CATEGORY_THIRD_DEPTH[labelText]) {
    return CATEGORY_THIRD_DEPTH[labelText].map((label) => ({
      label,
      path: subItem.path || fallbackPath,
    }));
  }

  const matchedKey = Object.keys(CATEGORY_THIRD_DEPTH).find(
    (key) => labelText.includes(key) || key.includes(labelText)
  );

  if (matchedKey) {
    return CATEGORY_THIRD_DEPTH[matchedKey].map((label) => ({
      label,
      path: subItem.path || fallbackPath,
    }));
  }

  return ['추천상품', '베스트셀러', '신규등록', '기획특가'].map((label) => ({
    label,
    path: subItem.path || fallbackPath,
  }));
}

function Header() {
  const { isLoggedIn, logout } = useCustomerAuth();
  const [isGnbOpen, setIsGnbOpen] = useState(false);
  const [isAllMenuOpen, setIsAllMenuOpen] = useState(false);
  const [megaTop, setMegaTop] = useState(210);
  const gnbListRef = useRef(null);
  const megaInnerRef = useRef(null);
  const allMenuWrapRef = useRef(null);

  // 검색창 드롭다운 상태 및 데이터
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [recentKeywords, setRecentKeywords] = useState([
    '아기 용품',
    '신선한 과일',
    '바이슈코 향수',
  ]);
  const searchWrapRef = useRef(null);

  const updateMegaTop = () => {
    const targetEl = gnbListRef.current || allMenuWrapRef.current;
    if (!targetEl) return;
    const { bottom } = targetEl.getBoundingClientRect();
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
      setIsAllMenuOpen(false);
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

  // 전체보기 메가메뉴 열린 상태에서 스크롤 시 닫기
  useEffect(() => {
    if (!isAllMenuOpen) return;

    const handleScroll = () => {
      setIsAllMenuOpen(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isAllMenuOpen]);

  // 전체보기 메가메뉴 바깥 클릭 시 닫기
  useEffect(() => {
    if (!isAllMenuOpen) return;

    const handleClickOutside = (e) => {
      if (allMenuWrapRef.current && !allMenuWrapRef.current.contains(e.target)) {
        setIsAllMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAllMenuOpen]);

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

  const handleToggleAllMenu = () => {
    updateMegaTop();
    setIsGnbOpen(false);
    setIsSearchOpen(false);
    setIsAllMenuOpen((prev) => !prev);
  };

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
          <li>
            {isLoggedIn
              ? <button type="button" onClick={logout}>LOGOUT</button>
              : <Link to='/login'>LOGIN</Link>}
          </li>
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
        <div className="all_menu_area" ref={allMenuWrapRef}>
          <button
            type="button"
            className={`all_menu ${isAllMenuOpen ? 'active' : ''}`}
            aria-expanded={isAllMenuOpen}
            onClick={handleToggleAllMenu}
          >
            <img src={allMenu} alt="전체메뉴" />전체보기
          </button>

          {isAllMenuOpen && (
            <div
              className="all_mega_menu_wrap"
              style={{ top: `${megaTop + 15}px` }}
            >
              <div className="all_mega_inner">
                <div className="all_mega_header">
                  <strong className="all_mega_title">전체 카테고리</strong>
                  <button
                    type="button"
                    className="all_mega_close_btn"
                    onClick={() => setIsAllMenuOpen(false)}
                    aria-label="전체메뉴 닫기"
                  >
                    ×
                  </button>
                </div>

                <div className="all_mega_grid">
                  {GnbSubMenus.map((menu) => {
                    const subList = menu.subItems || [];

                    return (
                      <div className="all_mega_col" key={menu.id}>
                        <Link
                          to={menu.path}
                          className="all_mega_depth1"
                          onClick={() => setIsAllMenuOpen(false)}
                        >
                          {menu.title}
                        </Link>

                        <ul className="all_mega_depth2_list">
                          {subList.map((sub, i) => {
                            const thirdItems = getThirdDepthItems(sub, menu.path);

                            return (
                              <li
                                key={`${menu.id}-${i}`}
                                className="all_mega_depth2_item"
                              >
                                <Link
                                  to={sub.path}
                                  className="all_mega_depth2_link"
                                  onClick={() => setIsAllMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>

                                <ul className="all_mega_depth3_list">
                                  {thirdItems.map((third, tIdx) => (
                                    <li key={`${menu.id}-${i}-${tIdx}`}>
                                      <Link
                                        to={third.path}
                                        onClick={() => setIsAllMenuOpen(false)}
                                      >
                                        {third.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div
            ref={gnbListRef}
            className="gnb_list_wrap"
            onMouseEnter={() => {
              if (!isSearchOpen && !isAllMenuOpen) {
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

            {isGnbOpen && !isSearchOpen && !isAllMenuOpen && (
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
                        modules={[Autoplay, EffectFade]}
                        slidesPerView={1}
                        loop={promoBanners.length > 1}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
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
                setIsAllMenuOpen(false);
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
