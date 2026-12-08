import React from 'react'
import { Link } from 'react-router'
import iconStar from '../../assets/images/star_icon.svg';
import RoketDelivery from '../../assets/images/rocket.svg';
import CartIcon from '../../assets/images/cart_icon_bk.svg';
import {Swiper, SwiperSlide} from 'swiper/react'
import {Pagination, Navigation, Autoplay, Scrollbar} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import BestFashion01 from '../images/main/best_prd_img01.jpg';
import BestFashion02 from '../images/main/best_prd_img02.jpg';
import BestFashion03 from '../images/main/best_prd_img03.jpg';
import BestFashion04 from '../images/main/best_prd_img04.jpg';

import slideArrowRight02 from '../images/main/main_slide_arrow_right02.png'
import slideArrowLeft02 from '../images/main/main_slide_arrow_left02.png'

function Contents05() {
  return (
    <>
      <section className='section_wrap contents05'>
        <article className='title_wrap'>
          <h2 className='section_title'>이 상품, 구매할 때 되지 않으셨나요?</h2>
          <p className='txt_p'>고객님이 자주 구매하신 상품의 주기예요. 놓치지 말고 간편하게 챙겨보세요!</p>
        </article>
        <article className='best_category_wrap'>
          <div className='category_tab left'>
            <ul className='category_tab_list'>
              <li className="category_tab_menu active">
                <Link to='#none'>패션</Link>
                <span className='on'>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>리빙</Link>
                <span className=''>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>식품</Link>
                <span className=''>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>디지털</Link>
                <span className=''>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>모빌리티</Link>
                <span className=''>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>취미</Link>
                <span className=''>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>패밀리</Link>
                <span className=''>더보기 +</span>
              </li>
              <li className="category_tab_menu">
                <Link to='#none'>쿠팡로켓</Link>
                <span className=''>더보기 +</span>
              </li>
            </ul>
          </div>
          <div className='category_tab_content right'>
            <Swiper
              modules={[Navigation, Pagination, Scrollbar, Autoplay]}
              spaceBetween={32} //슬라이드간격
              slidesPerView={3.2} //보여지는 슬라이드 개수
              loop={true}
              navigation={{
                prevEl: '.contents05 .contents05_btn_wrap .slide_prev',
                nextEl: '.contents05 .contents05_btn_wrap .slide_next',
              }}
              autoplay={{ delay: 3000 }} //자동슬라이드시간
              pagination={{ 
                type: 'fraction',
                el: '.best_product_btn_wrap .pagination_box',
              }}
              className='contents_slide05' //슬라이드서식 적용하고 싶으면 작성하기
            >
              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion01} alt='패션이미지'/>
                    <strong className='discount_badge'>24<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>데일리 캔버스 크로스 메신저백<br/>(차콜 그레이)</p>
                        <span className='price cost'>34,900 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>3.5</span>
                          <span className='review_count'>(210)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>34,900 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>
              
              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion02} alt='패션이미지'/>
                    <strong className='discount_badge'>35<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>프리미엄 울 블렌드 카디건<br/>(다크 네이비)</p>
                        <span className='price cost'>65,800 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>4.6</span>
                          <span className='review_count'>(3,120)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>42,800 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion03} alt='패션이미지'/>
                    <strong className='discount_badge'>18<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>소프트 캐시미어 라이크 니트<br/>(오트밀 브라운)</p>
                        <span className='price cost'>36,500 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>4.9</span>
                          <span className='review_count'>(6,210)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>29,900 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion04} alt='패션이미지'/>
                    <strong className='discount_badge'>20<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>코지 릴렉스 핏 코튼 스웨트셔츠<br/>(아이보리)</p>
                        <span className='price cost'>41,000 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>4.7</span>
                          <span className='review_count'>(210)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>32,900 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion01} alt='패션이미지'/>
                    <strong className='discount_badge'>24<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>데일리 캔버스 크로스 메신저백<br/>(차콜 그레이)</p>
                        <span className='price cost'>34,900 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>3.5</span>
                          <span className='review_count'>(210)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>34,900 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>
              
              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion02} alt='패션이미지'/>
                    <strong className='discount_badge'>35<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>프리미엄 울 블렌드 카디건<br/>(다크 네이비)</p>
                        <span className='price cost'>65,800 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>4.6</span>
                          <span className='review_count'>(3,120)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>42,800 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion03} alt='패션이미지'/>
                    <strong className='discount_badge'>18<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>소프트 캐시미어 라이크 니트<br/>(오트밀 브라운)</p>
                        <span className='price cost'>36,500 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>4.9</span>
                          <span className='review_count'>(6,210)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>29,900 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='best_product_list_item'>
                  <div className='img_box'>
                    <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                    <img src={BestFashion04} alt='패션이미지'/>
                    <strong className='discount_badge'>20<span className='percent'>%</span></strong>
                  </div>
                  <div className='text_box'>
                    <div className='info_box top'>
                        <p className='txt_p'>코지 릴렉스 핏 코튼 스웨트셔츠<br/>(아이보리)</p>
                        <span className='price cost'>41,000 원</span>
                    </div>
                    <div className='info_box bottom'>
                        <div className='txt_p'>
                          <img src={iconStar} alt='별점아이콘'/>
                          <span className='rating_score'>4.7</span>
                          <span className='review_count'>(210)</span>
                        </div>
                        <div className='price_info'>
                          <strong className='price discount'>32,900 <span className='price_won'>원</span></strong>
                        </div>
                    </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </SwiperSlide>
            </Swiper>
            <div className="best_product_btn_wrap">
              <div className="slide_prev"><img src={slideArrowLeft02} alt="이전버튼"/></div>
              <div className="pagination_box"></div>
              <div className="slide_next"><img src={slideArrowRight02} alt="다음버튼"/></div>
            </div>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents05