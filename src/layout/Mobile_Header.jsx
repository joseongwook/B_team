// [역할] 작은 화면에 맞춘 상단 메뉴를 보여 줍니다.
// [흐름] 데스크톱용 Header와 함께 배치하고 화면 너비로 표시 여부를 정합니다.

import React from 'react';
import { Link } from 'react-router';
import logoImg from '../assets/images/logo.svg';
import MobileUser from '../assets/images/m_btn_user.png'
import MobileBussiness from '../assets/images/m_bussiness_icon.png';
import MobileSearch from '../assets/images/m_search_icon.png';

function Mobile_Header({ onOpenSearch }) {
  return (
    <header className='pc_hidden display_show_999'>
      <div className='m_header_wrap'>
        <div className="m_logo_area">
          <h1>
            <Link to='/'>
              <img src={logoImg} alt="사이트로고" />
            </Link>
          </h1>
        </div>
        <nav className="m_lnb_area">
          <ul className="m_lnb_list">
            <li><Link to='/login'><img src={MobileUser} alt='로그인/회원가입'/></Link></li>
            <li><Link to='/business'><img src={MobileBussiness} alt='판매자 가입'/></Link></li>
            <li>
              <button
                type="button"
                className="m_search_open_btn"
                onClick={onOpenSearch}
                aria-label="검색 열기"
              >
                <img src={MobileSearch} alt='검색'/>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Mobile_Header