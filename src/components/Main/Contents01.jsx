import React from 'react'
import { Link } from 'react-router'
import iconStar from '../../assets/images/star_icon.svg';
import RoketDelivery from '../../assets/images/rocket.svg';
import {Swiper, SwiperSlide} from 'swiper/react'
import {Pagination, Navigation, Autoplay, Scrollbar} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import CartIcon from '../../assets/images/cart_icon_bk.svg';
import MainReorderimg01 from '../images/main/main_reorder_img01.jpg';
import MainReorderimg02 from '../images/main/main_reorder_img02.jpg';
import MainReorderimg03 from '../images/main/main_reorder_img03.jpg';
import MainReorderimg04 from '../images/main/main_reorder_img04.jpg';
import MainReorderimg05 from '../images/main/main_reorder_img05.jpg';
import MainReorderimg06 from '../images/main/main_reorder_img06.jpg';
import MainReorderimg07 from '../images/main/main_reorder_img07.jpg';
import MainReorderimg08 from '../images/main/main_reorder_img08.jpg';
const TARGET_PATH = 'sub/product_detail_baby';

function Contents01() {
  return (
    <>
      <section className='section_wrap contents01'>
        <article className='title_wrap'>
          <h2 className='section_title'>이 상품, 구매할 때 되지 않으셨나요?</h2>
          <p className='txt_p'>고객님이 자주 구매하신 상품의 주기예요. 놓치지 말고 간편하게 챙겨보세요!</p>
        </article>
        <article className='contents_slide_wrap'>
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, Autoplay]}
            spaceBetween={16} //슬라이드간격
            slidesPerView={5} //보여지는 슬라이드 개수
            loop={true}
            autoplay={{ delay: 3000 }} //자동슬라이드시간
            pagination={{ type: 'bullets', clickable: true}}
            scrollbar={{ draggable: true }} //터치스크롤 가능 여부
            className='contents_slide01' //슬라이드서식 적용하고 싶으면 작성하기
          >
            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg01} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>14</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[스와들업] 신생아 출산선물 꿀잠 필수품 기적의 속싸개</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.1</span>
                        <span className='review_count'>(9,428)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>48,720 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg02} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>2</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[그린맘] 베이직 PPSU 슬림 젖병 150ml</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.6</span>
                        <span className='review_count'>(3,428)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>16,310 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg03} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>5</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[아가짱] 순면 밤부 아기 가제 엠보 손수건 10장</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.1</span>
                        <span className='review_count'>(9,428)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>48,720 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg04} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>7</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[네이쳐러브메레] 아기세탁세제 리필형 1.3L 3개</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>3.9</span>
                        <span className='review_count'>(1,568)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>12,550 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg05} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>1</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[아이팜] 신생아 아기욕조 등받이 싱크대 유아욕조</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.9</span>
                        <span className='review_count'>(37)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>32,010 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg06} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>2</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[벨몽] 벨몽 뱀부코튼 신생아 속싸개 아기블랭킷 아기이불</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.1</span>
                        <span className='review_count'>(9,428)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>48,720 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg07} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>22</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[아가드] 베베 아기 목욕 가운 유아 샤워 비치 타올</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>5.0</span>
                        <span className='review_count'>(1,728)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>36,460 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={TARGET_PATH} className='slide_link'>
                <div className='img_box'>
                  <span className='rocket_badge'><img src={RoketDelivery} alt='로켓프레시'/></span>
                  <img src={MainReorderimg08} alt="유아용품"/>
                  <div className='buy_count_badge'><span className='buy_count'>14</span>회 구매</div>
                </div>
                <div className='text_box'>
                  <div className='info_box top'>
                      <p className='txt_p'>[아망떼] 샤이닝스타 알러지케어 유아토퍼 100x140</p>
                  </div>
                  <div className='info_box bottom'>
                      <div className='txt_p'>
                        <img src={iconStar} alt='별점아이콘'/>
                        <span className='rating_score'>4.3</span>
                        <span className='review_count'>(1,428)</span>
                      </div>
                      <div className='price_info'>
                        <strong className='price discount'>24,900 <span className='price_won'>원</span></strong>
                      </div>
                  </div>
                  <button className='button cart_btn'>
                    <img src={CartIcon} alt='카트아이콘'/>담기
                  </button>
                </div>
              </Link>
            </SwiperSlide>
          </Swiper>
        </article>
      </section>
    </>
  )
}

export default Contents01