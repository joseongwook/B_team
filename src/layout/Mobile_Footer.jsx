// [역할] 작은 화면에 맞춘 하단 안내를 보여 줍니다.
// [흐름] 화면 크기에 따라 보이는 영역은 공통 스타일에서 조절합니다.

import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import "../assets/styles/common.css";
import "../assets/styles/reset.css";
import Blog from "../assets/images/footer_icon_blog.svg";
import Facebook from "../assets/images/footer_icon_facebook.svg";
import Insta from "../assets/images/footer_icon_insta.svg";
import Down from "../assets/images/down_arrow_icon.svg";
import Footerlogo from "../assets/images/footer_logo.svg";
import Plus from "../assets/images/plus_icon.png";
import Minus from "../assets/images/minus_icon.png";

const GLOBAL_SITES = [
  { label: 'Coupang Taiwan 酷澎台灣', url: '#none' },
];

const FOOTER_SECTIONS = [
  {
    key: 'company',
    title: '회사 & 서비스',
    items: [
      { label: '회사소개' },
      { label: 'Investor Relations' },
      { label: '인재채용' },
      { label: '공지사항' },
      { label: '고객의 소리' },
      { label: '판매자/제휴 문의' },
      { label: '제휴마케팅 / 광고안내' },
      { label: '와우 멤버십 혜택', to: '/sub/membership' },
    ],
  },
  {
    key: 'support',
    title: '고객지원 & 센터',
    items: [
      { label: '고객센터', to: '/sub/cscenter' },
      { label: '1577-7011(유료)' },
      { label: 'FAQ' },
      { label: '전자금융거래분쟁처리담당' },
      { label: '재무지급보증 안내' },
      { label: '안전거래센터' },
      { label: '사이트맵' },
    ],
  },
  {
    key: 'terms',
    title: '약관 & 보안',
    items: [
      { label: '개인정보 처리방침' },
      { label: '이용약관' },
      { label: '전자금융거래이용약관' },
      { label: '정보보호/개인정보보호 인증' },
      { label: '쿠팡페이 이용약관' },
      { label: '신뢰관리센터' },
    ],
  },
];

function Mobile_Foooter() {
  const [selectedSite, setSelectedSite] = useState('Global Site');
  const [isSiteOpen, setIsSiteOpen] = useState(false);
  const [openKey, setOpenKey] = useState(null);
  const siteWrapRef = useRef(null);

  // [설명] 바깥 영역 클릭 시 닫기
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (siteWrapRef.current && !siteWrapRef.current.contains(e.target)) {
        setIsSiteOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelectSite = (e, label) => {
    e.preventDefault();
    setSelectedSite(label);
    setIsSiteOpen(false);
  };

  const handleToggleSection = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <footer className='pc_hidden display_show_1024'>
      <div className="m_footer_area">
        <div className="m_footer_sns">
          <ul className="sns_list">
            <li><a href="#none" title="블로그 바로가기"><img src={Blog} alt="블로그 아이콘" /></a></li>
            <li><a href="#none" title="페이스북 바로가기"><img src={Facebook} alt="페이스북 아이콘" /></a></li>
            <li><a href="#none" title="인스타 바로가기"><img src={Insta} alt="인스타 아이콘" /></a></li>
          </ul>
        </div>

        <nav className="m_info_area">
          <div className='m_site_select_item'>
            <div
              className={`m_site_select_wrap ${isSiteOpen ? 'active' : ''}`}
              ref={siteWrapRef}
            >
              <button
                type="button"
                className="m_site_select"
                onClick={() => setIsSiteOpen((prev) => !prev)}
                aria-expanded={isSiteOpen}
              >
                <span>{selectedSite}</span>
                <span className="down_arrow">
                  <img src={Down} alt="화살표 아이콘" />
                </span>
              </button>
              {isSiteOpen && (
                <div className="m_site_choice_wrap">
                  <ul className="m_site_choice_list">
                    {GLOBAL_SITES.map((site) => (
                      <li
                        key={site.label}
                        className={`list_item ${
                          selectedSite === site.label ? 'selected' : ''
                        }`}
                      >
                        <a
                          href={site.url}
                          title={site.label}
                          onClick={(e) => handleSelectSite(e, site.label)}
                        >
                          {site.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </nav>

        {FOOTER_SECTIONS.map((section) => {
          const isOpen = openKey === section.key;
          return (
            <nav className={`m_info_area line ${isOpen ? 'open' : ''}`} key={section.key}>
              <p
                className="txt_p"
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => handleToggleSection(section.key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggleSection(section.key);
                  }
                }}
              >
                {section.title}{' '}
                <img
                  src={isOpen ? Minus : Plus}
                  alt={isOpen ? '마이너스 아이콘' : '플러스 아이콘'}
                />
              </p>
              {isOpen && (
                <ul className="m_info_list is_open">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      {item.to ? <Link to={item.to}>{item.label}</Link> : item.label}
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          );
        })}

        <nav className="m_info_area">
          <p className="txt_p">사업자 &amp; 법적 정보</p>
          <ul className="info_list">
            <li>상호명 및 호스팅 정보 제공 : 00(주)</li>
            <li>대표이사 : 000</li>
            <li>(000000)서울시 광진구 아차산로 000</li>
            <li>사업자 등록번호 : 000 - 00 - 00000</li>
            <li>통신판매업신고 : 0000-0000-0000</li>
            <li>사업자정보확인</li>
          </ul>
        </nav>

        <div className="m_info_area">
          <div className="m_footer_copy_area">
            <p className="m_footer_desc">
              사이버몰 내 판매되는 상품 중에는 쿠팡에 등록한 개별 판매자가 판매하는
              마켓플레이스(오픈마켓) 상품이 포함되어 있습니다.<br /><br />
              마켓플레이스(오픈마켓) 상품의 경우 쿠팡은 통신판매중개자이며 통신판매의 당사자가 아닙니다.<br /><br />
              쿠팡은 상품, 거래정보 및 거래 등에 대하여 책임을 지지 않습니다.<br /><br />
              쿠팡은 소비자 보호와 안전거래를 위해 신뢰성상생센터(help@coupang.com)를 운영하고 있으며,
              관련 분쟁이 발생할 경우 별도의 분쟁 처리절차에 따라 분쟁이 처리됩니다.
            </p>
            <div className="m_footer_logo_area">
              <img src={Footerlogo} alt="푸터로고" />
            </div>
            <p className="m_footer_copy">
              Copyright &copy; Coupang Corp.<br/> 2010-2025 All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Mobile_Foooter;
