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

import Sale_Kitchen01 from '../images/main/sale_kitchen_img01.jpg';
import Sale_Kitchen02 from '../images/main/sale_kitchen_img02.jpg';
import Sale_Kitchen03 from '../images/main/sale_kitchen_img03.jpg';
import Sale_Kitchen04 from '../images/main/sale_kitchen_img04.jpg';
import Sale_Kitchen05 from '../images/main/sale_kitchen_img05.jpg';
import Sale_Kitchen06 from '../images/main/sale_kitchen_img06.jpg';
import Sale_Kitchen07 from '../images/main/sale_kitchen_img07.jpg';
import Sale_Kitchen08 from '../images/main/sale_kitchen_img08.jpg';

import Sale_Digital01 from '../images/main/sale_digital_img01.jpg';
import Sale_Digital02 from '../images/main/sale_digital_img02.jpg';
import Sale_Digital03 from '../images/main/sale_digital_img03.jpg';
import Sale_Digital04 from '../images/main/sale_digital_img04.jpg';
import Sale_Digital05 from '../images/main/sale_digital_img05.jpg';
import Sale_Digital06 from '../images/main/sale_digital_img06.jpg';
import Sale_Digital07 from '../images/main/sale_digital_img07.jpg';
import Sale_Digital08 from '../images/main/sale_digital_img08.jpg';

import Sale_BabyProduct01 from '../images/main/sale_baby_img01.jpg';
import Sale_BabyProduct02 from '../images/main/sale_baby_img02.jpg';
import Sale_BabyProduct03 from '../images/main/sale_baby_img03.jpg';
import Sale_BabyProduct04 from '../images/main/sale_baby_img04.jpg';
import Sale_BabyProduct05 from '../images/main/sale_baby_img05.jpg';
import Sale_BabyProduct06 from '../images/main/sale_baby_img06.jpg';
import Sale_BabyProduct07 from '../images/main/sale_baby_img07.jpg';
import Sale_BabyProduct08 from '../images/main/sale_baby_img08.jpg';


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
              <li className='tab_item beauty active'>뷰티</li>
              <li className='tab_item food'>식품</li>
              <li className='tab_item kitchen'>주방</li>
              <li className='tab_item digital'>가전</li>
              <li className='tab_item babyproduct'>유아용품</li>
            </ul>
          </div>
          <div className='tab_content active'>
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
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food01} alt='식품이미지'/>
                  <strong className='discount_badge'>4<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[싱귤생귤] 당도선별 12brix<br/>프리미엄 노지감귤 3kg</p>
                      <span className='price cost'>47,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.7</span>
                        <span className='review_count'>(309)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>23,280 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food02} alt='식품이미지'/>
                  <strong className='discount_badge'>45<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[프리미엄] 지리산 산청 한단<br/> 딸기 500g</p>
                      <span className='price cost'>29,800 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.6</span>
                        <span className='review_count'>(24,509)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>16,390 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food03} alt='식품이미지'/>
                  <strong className='discount_badge'>20<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[피코크] 현우동 키츠네우동<br/>606g(2인분)</p>
                      <span className='price cost'>9,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.8</span>
                        <span className='review_count'>(1,289)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>7,984 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food04} alt='식품이미지'/>
                  <strong className='discount_badge'>8<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[오뚜기] 알리오올리오 <br/>파스타 221g</p>
                      <span className='price cost'>14,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.5</span>
                        <span className='review_count'>(316)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>13,660 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food05} alt='식품이미지'/>
                  <strong className='discount_badge'>6<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>독일식 정통 수제 브라트 부어스트<br/>170g x 3팩</p>
                      <span className='price cost'>17,100 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.6</span>
                        <span className='review_count'>(24,509)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>16,070 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food06} alt='식품이미지'/>
                  <strong className='discount_badge'>4<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[풀무원] 얄피꽉찬 생 물만두<br/> 250g x 2개</p>
                      <span className='price cost'>16,770 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.8</span>
                        <span className='review_count'>(22,237)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>15,940 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food07} alt='식품이미지'/>
                  <strong className='discount_badge'>20<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[호주산] 청정우 냉장 앞다리<br/> 샤브샤브 (400g)</p>
                      <span className='price cost'>19,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.7</span>
                        <span className='review_count'>(5,269)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>15,920 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Food08} alt='식품이미지'/>
                  <strong className='discount_badge'>45<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[으뜸한돈]국내산 한돈 <br/>냉장 오겹살 500g (구이용)</p>
                      <span className='price cost'>29,800 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.6</span>
                        <span className='review_count'>(24,509)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>16,390 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
            </ul>
            <button className='button more_btn'>식품 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></button>
          </div>
          <div className='tab_content'>
            <ul className='product_list'>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen01} alt='주방이미지'/>
                  <strong className='discount_badge'>33<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[쿡에버] 냄비 2종세트<br/>(찜기포함)</p>
                      <span className='price cost'>59,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.7</span>
                        <span className='review_count'>(4)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>39,000 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen02} alt='주방이미지'/>
                  <strong className='discount_badge'>40<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[글락스락] 글라스락<br/>센스 ~40% OFF</p>
                      <span className='price cost'>10,900</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.7</span>
                        <span className='review_count'>(201)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>6,540 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen03} alt='주방이미지'/>
                  <strong className='discount_badge'>6<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[4+1 패키지] 더 깨끗한 국산 고급 수저세트<br/>식기세척기 겸용</p>
                      <span className='price cost'>60,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.8</span>
                        <span className='review_count'>(49)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>56,170 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen04} alt='주방이미지'/>
                  <strong className='discount_badge'>54<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[테팔] 매직핸즈 엑스엘포스<br/>트라이미 4P세트</p>
                      <span className='price cost'>87,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.5</span>
                        <span className='review_count'>(28)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>39,900 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen05} alt='주방이미지'/>
                  <strong className='discount_badge'>4<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[테팔] 컴포트 주방칼<br/>식도 15cm</p>
                      <span className='price cost'>21,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.7</span>
                        <span className='review_count'>(829)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>20,850 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen06} alt='주방이미지'/>
                  <strong className='discount_badge'>10<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[코렐] 해리포터 에디션<br/>디너웨어 세트 5P 1세트</p>
                      <span className='price cost'>80,710 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(3)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>72,010 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen07} alt='주방이미지'/>
                  <strong className='discount_badge'>7<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[ScrubDaddy] 스크럽 대디 스펀지<br/>수세미 4컬러</p>
                      <span className='price cost'>27,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.8</span>
                        <span className='review_count'>(154)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>25,670 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Kitchen08} alt='주방이미지'/>
                  <strong className='discount_badge'>12<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[릴팡] 산리오 가방스텐식판세트<br/>시나모롤</p>
                      <span className='price cost'>23,500 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.4</span>
                        <span className='review_count'>(2,509)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>20,450 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
            </ul>
            <button className='button more_btn'>주방 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></button>
          </div>
          <div className='tab_content'>
            <ul className='product_list'>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital01} alt='가전이미지'/>
                  <strong className='discount_badge'>19<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[LG전자] LG 트롬<br/>드럼세탁기(21KG) F21VDSKR</p>
                      <span className='price cost'>1,241,380 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(9)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>1,005,518 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital02} alt='가전이미지'/>
                  <strong className='discount_badge'>5<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[삼성전자] 냉동고 프리스탠딩 1도어<br/>서랍형 227L RZ22CG4000WW</p>
                      <span className='price cost'>538,700</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(4)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>510,190 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital03} alt='가전이미지'/>
                  <strong className='discount_badge'>5<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[LG전자] 트롬 <br/>건조겸용 드럼세탁기 9kg FY9WT </p>
                      <span className='price cost'>628,500 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>3.0</span>
                        <span className='review_count'>(1)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>590,800 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital04} alt='가전이미지'/>
                  <strong className='discount_badge'>19<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[LG전자] LG 스탠바이미 2 Max<br/>32인치(80cm) 32LX6BEGA</p>
                      <span className='price cost'>1,627,020 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(1)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>1,317,887 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital05} alt='가전이미지'/>
                  <strong className='discount_badge'>10<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[쿠쿠] 6인용 트윈프레셔 마스터셰프<br/>화이트 CRP-LHTR0610FWM</p>
                      <span className='price cost'>366,960 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.7</span>
                        <span className='review_count'>(563)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>330,264 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital06} alt='가전이미지'/>
                  <strong className='discount_badge'>10<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[LG전자] 올레드 evo AI TV<br/>65인치 OLED65G6KNA 벽걸이형</p>
                      <span className='price cost'>3,850,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(1)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>3,437,280 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital07} alt='가전이미지'/>
                  <strong className='discount_badge'>4<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[LG전자] 퓨리케어 AI 오브제컬렉션<br/> 360˚ 공기청정기 AS336NSLC</p>
                      <span className='price cost'>1,068,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.8</span>
                        <span className='review_count'>(2)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>1,020,700 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_Digital08} alt='가전이미지'/>
                  <strong className='discount_badge'>6<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[삼성] 2026 Neo QLED QNH80<br/>스탠드형 KQ75QNH80AFXKR</p>
                      <span className='price cost'>2,800,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.2</span>
                        <span className='review_count'>(5)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>2,632,000 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
            </ul>
            <button className='button more_btn'>가전 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></button>
          </div>
          <div className='tab_content'>
            <ul className='product_list'>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct01} alt='유아용품이미지'/>
                  <strong className='discount_badge'>5<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[하기스] 맥스드라이 팬티 3단계<br/> 공용 중형 50매</p>
                      <span className='price cost'>41,875 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(23)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>40,200 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct02} alt='유아용품이미지'/>
                  <strong className='discount_badge'>12<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[퍼기] 간편 조리 이유식<br/> 멀티 실리콘 찜기 550ml 버터옐로우</p>
                      <span className='price cost'>15,000</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(2)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>13,900 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct03} alt='유아용품이미지'/>
                  <strong className='discount_badge'>11<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[퍼기] 이유식 실리콘 조리도구<br/> 토핑 스파츌라 토프브라운</p>
                      <span className='price cost'>8,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(1)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>7,900 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct04} alt='유아용품이미지'/>
                  <strong className='discount_badge'>10<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[퍼기] 이유식 보관용기 이중밀폐<br/> 아기 유아 실리콘 보관 드라이로즈</p>
                      <span className='price cost'>9,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.0</span>
                        <span className='review_count'>(3)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>8,900 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct05} alt='유아용품이미지'/>
                  <strong className='discount_badge'>9<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[퍼기] 토핑 이유식 냉장 냉동 멀티<br/> 큐브 12구 인디핑크</p>
                      <span className='price cost'>10,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(1)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>9,900 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct06} alt='유아용품이미지'/>
                  <strong className='discount_badge'>8<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[퍼기] 실리콘 이유식 조리도구<br/> 스파츌라 소 토프브라운</p>
                      <span className='price cost'>7,900 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(2)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>7,200 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct07} alt='유아용품이미지'/>
                  <strong className='discount_badge'>7<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[비앤비] 식품첨가물 젖병세정제<br/> 거품타입_400ml 리필형</p>
                      <span className='price cost'>9,706 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.9</span>
                        <span className='review_count'>(28)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>8,936 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
              <li className='product_list_item'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={Sale_BabyProduct08} alt='유아용품이미지'/>
                  <strong className='discount_badge'>5<span className='percent'>%</span></strong>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[리벤스] 라벤더 바이올렛 순수 물티슈<br/> 캡형 100매 * 10팩</p>
                      <span className='price cost'>10,000 원</span>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.2</span>
                        <span className='review_count'>(5)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>9,500 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                </div>
              </li>
            </ul>
            <button className='button more_btn'>유아용품 전체보기 <i className='fa-solid fa-chevron-right right_arrow'></i></button>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents02