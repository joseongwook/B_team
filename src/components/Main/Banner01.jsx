import React from 'react'
import BannerBlue from '../images/main/main_banner_blue.jpg';
import mBannerBlue from '../images/main/m_main_banner_blue.jpg';
import { Link } from 'react-router';
function Banner01() {
  return (
    <>
      <section className='banner_wrap blue'>
        <h2 className='blind'>배너영역</h2>
        <Link to="/sub/membership">
          <div className='img_box'> 
            <img className='display_none_768' src={BannerBlue} alt="배너이미지"/>
            <img className='pc_hidden display_show_768' src={mBannerBlue} alt="배너이미지"/>
            <div className='text_box'>
              <p className='txt_p'>내일 도착하는 로켓배송, 와우로 시작하세요</p>
              <span className='txt_span'>와우 멤버십 혜택 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></span>
            </div>
          </div>
        </Link>
      </section>
    </>
  )
}

export default Banner01
