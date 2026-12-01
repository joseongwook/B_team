import React from 'react'

import Sale_Beauty01 from '../images/main/sale_beauty_img01.jpg';
import Sale_Beauty02 from '../images/main/sale_beauty_img02.jpg';
import Sale_Beauty03 from '../images/main/sale_beauty_img03.jpg';
import Sale_Beauty04 from '../images/main/sale_beauty_img04.jpg';
import Sale_Beauty05 from '../images/main/sale_beauty_img05.jpg';
import Sale_Beauty06 from '../images/main/sale_beauty_img06.jpg';
import Sale_Beauty07 from '../images/main/sale_beauty_img07.jpg';
import Sale_Beauty08 from '../images/main/sale_beauty_img08.jpg';

import Sale_Food01 from '../images/main/sale_food_img01.jpg';
import Sale_Food02 from '../images/main/sale_food_img02.jpg';
import Sale_Food03 from '../images/main/sale_food_img03.jpg';
import Sale_Food04 from '../images/main/sale_food_img04.jpg';
import Sale_Food05 from '../images/main/sale_food_img05.jpg';
import Sale_Food06 from '../images/main/sale_food_img06.jpg';
import Sale_Food07 from '../images/main/sale_food_img07.jpg';
import Sale_Food08 from '../images/main/sale_food_img08.jpg';

function Contents02() {
  return (
    <>
      <section className='section_wrap contents02'>
        <div className='title_wrap'>
          <h2 className='section_title'>지금 세일 중이에요</h2>
          <p className='txt_p'>카테고리별 인기 상품을 지금 가장 합리적인 특가로 만나보세요!</p>
        </div>
        <div className='tab_wrap'>
          <ul className='tab_list'>
            <li className='tab_item beauty on'>뷰티</li>
            <li className='tab_item food'>식품</li>
            <li className='tab_item kitchen'>주방</li>
            <li className='tab_item electronics'>가전</li>
            <li className='tab_item babyproduct'>유아용품</li>
          </ul>
        </div>
        <div className='tab_content on'>
          <ul className='product_list'>
            <li><img src={Sale_Beauty01} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty02} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty03} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty04} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty05} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty06} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty07} alt='뷰티이미지'/></li>
            <li><img src={Sale_Beauty08} alt='뷰티이미지'/></li>
          </ul>
          <div className='button more_btn'>패션 전체보기<span></span></div>
        </div>
        <div className='tab_content'>
          <ul className='product_list'>
            <li><img src={Sale_Food01} alt='식품이미지'/></li>
            <li><img src={Sale_Food02} alt='식품이미지'/></li>
            <li><img src={Sale_Food03} alt='식품이미지'/></li>
            <li><img src={Sale_Food04} alt='식품이미지'/></li>
            <li><img src={Sale_Food05} alt='식품이미지'/></li>
            <li><img src={Sale_Food06} alt='식품이미지'/></li>
            <li><img src={Sale_Food07} alt='식품이미지'/></li>
            <li><img src={Sale_Food08} alt='식품이미지'/></li>
          </ul>
          <div className='button more_btn'>식품 전체보기<span></span></div>
        </div>
      </section>
    </>
  )
}

export default Contents02