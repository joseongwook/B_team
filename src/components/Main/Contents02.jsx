import React from 'react'
import iconStar from '../../assets/images/star_icon.svg';
import RoketDelivery from '../../assets/images/rocket.svg';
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
        <article className='content_wrap'>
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
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty01} alt='뷰티이미지'/>
                  <strong className='discount_badge'>45<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>클리오 베일 틴트 & 치크 팔레트 세트<br/> 01호 누드 블랭킷</p>
                      <span className='price cost'>47,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.8</span>
                        <span className='review_count'>(2,511)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>24,500 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty02} alt='뷰티이미지'/>
                  <strong className='discount_badge'>25<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>조율 아쿠아 선에센스 무기자차<br/>100ml + 50ml 기획세트</p>
                      <span className='price cost'>24,300 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.1</span>
                        <span className='review_count'>(1,258)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>18,200 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty03} alt='뷰티이미지'/>
                  <strong className='discount_badge'>35<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>아임프롬 피부 진정 허브 워터 토너<br/>& 수분 크림 듀오</p>
                      <span className='price cost'>49,200 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>3.8</span>
                        <span className='review_count'>(258)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>32,000 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty04} alt='뷰티이미지'/>
                  <strong className='discount_badge'>15<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>입생로랑 루쥬 볼립테 샤인 립스틱 <br/> 01호 누드 블랭킷</p>
                      <span className='price cost'>54,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.9</span>
                        <span className='review_count'>(5,918)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>46,000 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty05} alt='뷰티이미지'/>
                  <strong className='discount_badge'>15<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>라운드랩 1025 독도 클렌저<br/>150ml 대용량 1+1</p>
                      <span className='price cost'>18,200 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.2</span>
                        <span className='review_count'>(1,915)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>15,500 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty06} alt='뷰티이미지'/>
                  <strong className='discount_badge'>10<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>일리윤 세라마이드 아토 집중<br/>보습 로션 528ml, 2개입</p>
                      <span className='price cost'>24,100 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.2</span>
                        <span className='review_count'>(7,247)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>21,700 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty07} alt='뷰티이미지'/>
                  <strong className='discount_badge'>36<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>달바 비타 오일 크림<br/>영양 보습팩 50ml</p>
                      <span className='price cost'>38,300 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.1</span>
                        <span className='review_count'>(2,111)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>24,500 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={Sale_Beauty08} alt='뷰티이미지'/>
                  <strong className='discount_badge'>18<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>쿤달 꿀&마카다미아 네이처<br/>헤어 트리트먼트 500ml</p>
                      <span className='price cost'>29,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.2</span>
                        <span className='review_count'>(1,031)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>24,500 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
            </ul>
            <button className='button more_btn'>패션 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></button>
          </div>
          <div className='tab_content'>
            <ul className='product_list'>
              <li className='product_list_item'><img src={Sale_Food01} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food02} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food03} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food04} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food05} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food06} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food07} alt='식품이미지'/></li>
              <li className='product_list_item'><img src={Sale_Food08} alt='식품이미지'/></li>
            </ul>
            <button className='button more_btn'>식품 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></button>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents02