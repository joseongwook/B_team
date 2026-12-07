// src/layout/Header.jsx
import React from 'react';
import { Link } from 'react-router';
import "../assets/styles/common.css";
import "../assets/styles/reset.css";
import logoImg from "../assets/images/logo.svg";
import allMenu from "../assets/images/all_menu.svg";
import searCh from "../assets/images/search_icon.svg";

function Header() {
  return (
    /* 공통 헤더 영역 */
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
          <div className="all_menu"><img src={allMenu} alt="전체메뉴" />전체보기</div>
          <div className="gnb_list_wrap">
            <ul className="gnb_list">
              <li><Link to='/sub/fashion'>패션</Link></li>
              <li><Link to='/sub/living'>리빙</Link></li>
              <li><Link to='/sub/food'>식품</Link></li>
              <li><Link to='/sub/digital'>디지털</Link></li>
              <li><Link to='/sub/mobility'>모빌리티</Link></li>
              <li><Link to='/sub/hobby'>취미</Link></li>
              <li><Link to='/sub/family'>패밀리</Link></li>
              <li><Link to='/sub/rocket'>쿠팡로켓</Link></li>
            </ul>
          </div>
        </div>
        <div className="search_area">
          <form className="search_box">
            <input className="search_input" type="text" name="" id="" placeholder="검색어를 입력해주세요" />
            <button type="submit" className="search_btn" aria-label="검색"><img src={searCh} alt="" /></button>
          </form>
        </div>
      </nav>
    </header>
  );
}

export default Header;