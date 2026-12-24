// [역할] 모바일 하단의 바로가기 메뉴를 보여 줍니다.
// [흐름] 각 항목에 아이콘과 링크를 묶어 배치합니다.

import React from 'react';
import { Link } from 'react-router';
import McateGoryMenu from '../assets/images/m_btn_category.png';
import McateGoryHome from '../assets/images/m_btn_home.png';
import McateGoryCart from '../assets/images/m_btn_cart.png';
import McateGoryMypage from '../assets/images/m_btn_user.png';

function Mobile_Quickbar() {
  return (
    <>
      <div className='pc_hidden display_show_999 m_quick_bar'>
        <ul className='quick_list'>
          <li>
            <Link to=''>
              <div className='img_box'>
                <img src={McateGoryMenu} alt=''/>
              </div>
              <p className='txt_p'>카테고리</p>
            </Link>
          </li>
          <li>
            <Link to=''>
              <div className='img_box'>
                <img src={McateGoryHome} alt=''/>
              </div>
              <p className='txt_p'>홈</p>
            </Link>
          </li>
          <li>
            <Link to=''>
              <div className='img_box'>
                <img src={McateGoryCart} alt=''/>
              </div>
              <p className='txt_p'>장바구니</p>
            </Link>
          </li>
          <li>
            <Link to=''>
              <div className='img_box'>
                <img src={McateGoryMypage} alt=''/>
              </div>
              <p className='txt_p'>마이쿠팡</p>
            </Link>
          </li>
        </ul>
      </div>
    </>
  )
}

export default Mobile_Quickbar