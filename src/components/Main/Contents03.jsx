// [역할] 하루 특가 상품을 소개합니다.
// [흐름] 상품 이미지와 가격을 묶어 특가 영역에 배치합니다.

import React from 'react'
import { Link } from 'react-router'
import SpecialSale01 from '../images/main/special_slae_img01.png';
import SpecialSale02 from '../images/main/special_slae_img02.png';
import SpecialSale03 from '../images/main/special_slae_img03.png';
import SpecialSale04 from '../images/main/special_slae_img04.png';
import CartIcon from '../../assets/images/cart_icon_bk.svg';
function Contents03() {
  return (
    <>
      <section className='section_wrap contents03'>
        <article className='deal_side_box left'>
          <div className='title_wrap'>
            <h2 className='section_title'>단 하루, 반짝 특가</h2>
            <p className='txt_p'>오늘 하루만 이 가격! 실속 넘치는 유아용품 타임 특가!</p>
          </div>
          <div className='timer_wrap'>
            <span className='time hour'>15</span>
            <span className='time colon'>:</span>
            <span className='time minute'>22</span>
            <span className='time colon'>:</span>
            <span className='time second'>00</span>
          </div>
          <Link to="#none" className='view_btn'>유아용품 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></Link>
        </article>
        <article className='deal_side_box right'>
          <div className='deal_prd_box'>
            <ul className='deal_prd_list'>
              <li className='deal_prd_item'>
                <div className='img_box'>
                  <img src={SpecialSale01} alt="특가상품"/>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>네이처메이드 기저귀 공용 팬티형<br/>(단계별 선택), 4팩</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <span className='price cost'>78,000 원</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>35,100 <span className='price_won'>원</span></strong>
                        <strong className='price percent'>55<span className='price_percent'>%</span></strong>
                      </div>
                      <button className='button cart_btn'>
                        <img src={CartIcon} alt='카트아이콘'/>담기
                      </button>
                  </div>
                </div>
              </li>
              <li className='deal_prd_item'>
                <div className='img_box'>
                  <img src={SpecialSale02} alt="특가상품"/>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>시그니처 그린 아기물티슈<br/>캡형 20팩</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <span className='price cost'>36,000 원</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>23,400 <span className='price_won'>원</span></strong>
                        <strong className='price percent'>35<span>%</span></strong>
                      </div>
                      <button className='button cart_btn'>
                        <img src={CartIcon} alt='카트아이콘'/> 담기
                      </button>
                  </div>
                </div>
              </li>
              <li className='deal_prd_item'>
                <div className='img_box'>
                  <img src={SpecialSale03} alt="특가상품"/>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>PPSU 프리미엄 젖병<br/>+ 실리콘 젖꼭지 세트</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <span className='price cost'>45,000 원</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>18,000 <span className='price_won'>원</span></strong>
                        <strong className='price percent'>60<span>%</span></strong>
                      </div>
                      <button className='button cart_btn'>
                        <img src={CartIcon} alt='카트아이콘'/> 담기
                      </button>
                  </div>
                </div>
              </li>
              <li className='deal_prd_item'>
                <div className='img_box'>
                  <img src={SpecialSale04} alt="특가상품"/>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>시그니처 절충형 유모차 <br/>+ 레인커버 세트</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <span className='price cost'>450,000 원</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>337,500 <span className='price_won'>원</span></strong>
                        <strong className='price percent'>25<span>%</span></strong>
                      </div>
                      <button className='button cart_btn'>
                        <img src={CartIcon} alt='카트아이콘'/> 담기
                      </button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents03