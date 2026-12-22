import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import "../assets/styles/common.css";
import "../assets/styles/reset.css";
import Blog from "../assets/images/footer_icon_blog.svg";
import Facebook from "../assets/images/footer_icon_facebook.svg";
import Insta from "../assets/images/footer_icon_insta.svg";
import Down from "../assets/images/down_arrow_icon.svg";
// import Footerlogo from "../assets/images/footer_logo.svg";

const GLOBAL_SITES = [
  { label: 'Coupang Taiwan 酷澎台灣', url: '#none' },
];
function Mobile_Foooter() {
    const [selectedSite, setSelectedSite] = useState('Global Site');
    const [isSiteOpen, setIsSiteOpen] = useState(false);
    const siteWrapRef = useRef(null);
  
    // 바깥 영역 클릭 시 닫기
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
  return (
    <footer className='pc_hidden display_show_1024'>
      <div className="m_footer_area">
        <div className="m_footer_sns">
          <ul className="sns_list">
            <li><a href="#none"title="블로그 바로가기"><img src={Blog} alt="블로그 아이콘" /></a></li>
            <li><a href="#none"title="페이스북 바로가기"><img src={Facebook} alt="페이스북 아이콘" /></a></li>
            <li><a href="#none"title="인스타 바로가기"><img src={Insta} alt="인스타 아이콘" /></a></li>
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
      </div>
    </footer>
  )
}

export default Mobile_Foooter