// [역할] 모바일 하단의 바로가기 메뉴를 보여 줍니다.
// [흐름] 카테고리 클릭 시 전체 카테고리 오버레이 메뉴를 열고, 각 항목에 아이콘과 링크를 묶어 배치합니다.

import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import McateGoryMenu from '../assets/images/m_btn_category.png';
import McateGoryHome from '../assets/images/m_btn_home.png';
import McateGoryCart from '../assets/images/m_btn_cart.png';
import McateGoryMypage from '../assets/images/m_btn_user.png';
import { MEGA_CATEGORIES } from '../components/data/MobileMegaCategory';

function Mobile_Quickbar() {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [activeDepth1, setActiveDepth1] = useState(MEGA_CATEGORIES[0]?.depth1 ?? '');
  const location = useLocation();

  // 라우트 이동 시 카테고리 패널 자동 닫기
  useEffect(() => {
    setIsCategoryOpen(false);
  }, [location.pathname, location.search]);

  // 열려 있을 때 배경 스크롤 잠금
  useEffect(() => {
    if (!isCategoryOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isCategoryOpen]);

  const currentCategory =
    MEGA_CATEGORIES.find((item) => item.depth1 === activeDepth1) || MEGA_CATEGORIES[0];

  const buildCategoryUrl = (depth1, depth2, depth3) => {
    const params = new URLSearchParams();
    params.set('cat1', depth1);
    if (depth2) params.set('cat2', depth2);
    if (depth3) params.set('cat3', depth3);
    return `/sub/productSearch?${params.toString()}`;
  };

  return (
    <>
      {isCategoryOpen && (
        <div
          className="m_category_overlay"
          role="dialog"
          aria-modal="true"
          aria-label="전체 카테고리"
        >
          <div className="m_category_header">
            <h2 className="m_category_title">전체 카테고리</h2>
            <button
              type="button"
              className="m_category_close"
              onClick={() => setIsCategoryOpen(false)}
              aria-label="전체 카테고리 닫기"
            >
              ×
            </button>
          </div>

          <div className="m_category_body">
            {/* 좌측 1차 카테고리 탭 */}
            <ul className="m_category_depth1_list">
              {MEGA_CATEGORIES.map((cat) => (
                <li key={cat.depth1}>
                  <button
                    type="button"
                    className={`m_category_depth1_btn ${
                      currentCategory?.depth1 === cat.depth1 ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveDepth1(cat.depth1)}
                  >
                    {cat.depth1}
                  </button>
                </li>
              ))}
            </ul>

            {/* 우측 2차·3차 카테고리 */}
            <div className="m_category_panel">
              <div className="m_category_panel_top">
                <Link
                  to={buildCategoryUrl(currentCategory.depth1)}
                  className="m_category_all_link"
                  onClick={() => setIsCategoryOpen(false)}
                >
                  {currentCategory.depth1} 전체보기
                </Link>
              </div>

              <div className="m_category_groups">
                {currentCategory.groups.map((group) => (
                  <section key={group.depth2} className="m_category_group">
                    <Link
                      to={buildCategoryUrl(currentCategory.depth1, group.depth2)}
                      className="m_category_depth2_link"
                      onClick={() => setIsCategoryOpen(false)}
                    >
                      {group.depth2}
                    </Link>
                    <ul className="m_category_depth3_list">
                      {group.depth3.map((item) => (
                        <li key={item}>
                          <Link
                            to={buildCategoryUrl(currentCategory.depth1, group.depth2, item)}
                            onClick={() => setIsCategoryOpen(false)}
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="pc_hidden display_show_999 m_quick_bar">
        <ul className="quick_list">
          <li>
            <button
              type="button"
              className={`quick_btn ${isCategoryOpen ? 'is-active' : ''}`}
              onClick={() => setIsCategoryOpen((prev) => !prev)}
              aria-expanded={isCategoryOpen}
            >
              <div className="img_box">
                <img src={McateGoryMenu} alt="카테고리" />
              </div>
              <p className="txt_p">카테고리</p>
            </button>
          </li>
          <li>
            <Link to="/" onClick={() => setIsCategoryOpen(false)}>
              <div className="img_box">
                <img src={McateGoryHome} alt="홈" />
              </div>
              <p className="txt_p">홈</p>
            </Link>
          </li>
          <li>
            <Link to="/sub/cart" onClick={() => setIsCategoryOpen(false)}>
              <div className="img_box">
                <img src={McateGoryCart} alt="장바구니" />
              </div>
              <p className="txt_p">장바구니</p>
            </Link>
          </li>
          <li>
            <Link to="/sub/mypage" onClick={() => setIsCategoryOpen(false)}>
              <div className="img_box">
                <img src={McateGoryMypage} alt="마이쿠팡" />
              </div>
              <p className="txt_p">마이쿠팡</p>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Mobile_Quickbar;
