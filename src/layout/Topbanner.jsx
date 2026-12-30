// [역할] 고객 화면 맨 위의 배송 안내를 표시합니다.
// [흐름] App에서 Header보다 먼저 배치합니다.

import React from 'react';
import '../assets/styles/common.css';
import Close from '../assets/images/close_icon.svg';

function Topbanner({ onClose }) {
  return (
    <div className="top_banner">
      <p className="txt_p">설레는 쇼핑의 시작, <span className="">오늘 주문하고 내일 받는 로켓배송</span></p>
      <img
        className="close_btn"
        src={Close}
        alt="닫기 아이콘"
        onClick={onClose}
      />
    </div>
  );
}

export default Topbanner;
