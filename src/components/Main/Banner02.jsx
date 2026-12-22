import React from 'react'
import BannerCoral from '../images/main/main_banner_coral.jpg';
import mBannerCoral from '../images/main/m_main_banner_coral.jpg';
import { Link } from 'react-router';
function Banner02() {
  return (
    <>
      <section className='banner_wrap blue'>
        <h2 className='blind'>배너영역</h2>
        <Link to="/sub/bestsale">
          <div className='img_box'>
            <img className='display_none_768' src={BannerCoral} alt="배너이미지"/>
            <img className='pc_hidden display_show_768' src={mBannerCoral} alt="배너이미지"/>
            <div className='text_box'>
              <p className='txt_p'>지금 가장 핫한 인기 상품 최대 70% 특가</p>
              <span className='txt_span'>인기상품 특가 전체 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></span>
            </div>
          </div>
        </Link>
      </section>
    </>
  )
}

export default Banner02