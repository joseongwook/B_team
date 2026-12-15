import React from 'react'
// src/layout/Topbanner.jsx
import "../assets/styles/common.css";
import Close from '../assets/images/close_icon.svg'
function Topbanner() {
  return (
    <div className="top_banner">
      <p className="txt_p">설레는 쇼핑의 시작, <span className="">오늘 주문하고 내일 받는 로켓배송</span></p>
      <img className='close_btn' src={Close} alt="닫기 아이콘"/>
    </div>
  );
}

export default Topbanner;