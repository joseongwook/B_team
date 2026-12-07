import React, { useRef } from 'react'
import {Swiper, SwiperSlide} from 'swiper/react'
import {Pagination, Navigation, Autoplay, Scrollbar} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Promothion01 from '../images/main/main_promothion_img01.jpg';
import Promothion02 from '../images/main/main_promothion_img02.jpg';
import Promothion03 from '../images/main/main_promothion_img03.jpg';
import Promothion04 from '../images/main/main_promothion_img04.jpg';
import Promothion05 from '../images/main/main_promothion_img05.jpg';
import Promothion06 from '../images/main/main_promothion_img06.jpg';

import Promotionslidearrowright from '../images/main/main_slide_arrow_right01.png'
import Promotionslidearrowleft from '../images/main/main_slide_arrow_left01.png'

function Contents04() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      <section className='section_wrap contents04'>
        <article className='title_wrap'>
          <h2 className='section_title'>이 상품, 구매할 때 되지 않으셨나요?</h2>
          <p className='txt_p'>고객님이 자주 구매하신 상품의 주기예요. 놓치지 말고 간편하게 챙겨보세요!</p>
        </article>
        <article className='content_slide_wrap'>
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, Autoplay]}
            spaceBetween={30} //슬라이드간격
            slidesPerView={2} //보여지는 슬라이드 개수
            slidesPerGroup={2}
            loop={true}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onSwiper={(swiper) => {
              setTimeout(() => {
                if (swiper.params && swiper.params.navigation) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
              });
            }}
            autoplay={{ delay: 3000 }} //자동슬라이드시간
            pagination={{ type: 'bullets', clickable: true}}
            className='promothion_slide' //슬라이드서식 적용하고 싶으면 작성하기
          >
            <SwiperSlide>
              <img src={Promothion01} alt="슬라이드01"/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>단 7일간 최대 40% 할인</span>
                  일상을 바꾸는 스마트 테크<br/>
                  인기 디지털 가전 모음전
                  <span className='txt_span bottom'>무선 이어폰부터 스마트워치까지 인기 테크 모음</span>
                </p>
                <div className='button more_btn'>혜택 보러가기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <img src={Promothion02} alt="슬라이드02"/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>구매 시 단독 기프트 증정</span>
                  피부 본연의 빛을 깨우는<br/>
                  프리미엄 뷰티 브랜드관
                  <span className='txt_span bottom'>백화점 인기 스킨케어와 베스트 아이템</span>
                </p>
                <div className='button more_btn'>브랜드관 보러가기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <img src={Promothion03} alt="슬라이드03"/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>매일 아침 산지직송 특가</span>
                  오늘 주문하면 내일 새벽 도착<br/>
                  제철 과일·신선 먹거리 특가
                  <span className='txt_span bottom'>선한 유기농 식재료와 신선 식품을 한자리에</span>
                </p>
                <div className='button more_btn'>신선 특가 구경하기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <img src={Promothion04} alt="슬라이드04"/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>감성 인테리어 최대 50% OFF</span>
                  머무는 공간의 분위기를 바꾸는<br/>
                  감성 홈인테리어·리빙 제안
                  <span className='txt_span bottom'>무드 조명부터 포근한 패브릭·디퓨저 소품 모음</span>
                </p>
                <div className='button more_btn'>리빙 컬렉션 보러가기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <img src={Promothion05} alt="슬라이드05"/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>신상 컬렉션 첫 공개</span>
                  데일리 룩에 감각을 더하는<br/>
                  시즌 트렌드 패션·잡화 위크
                  <span className='txt_span bottom'>베이직 스니커즈부터 미니멀 가방·아이웨어까지</span>
                </p>
                <div className='button more_btn'>스타일링 제안 보러가기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <img src={Promothion06} alt="슬라이드06"/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>건강한 하루를 위한 습관</span>
                  온 가족 활력을 채우는 시간<br/>
                  헬스·건강기능식품 슈퍼 세일
                  <span className='txt_span bottom'>인기 비타민부터 스포츠 보틀·웰니스 용품 특가</span>
                </p>
                <div className='button more_btn'>건강 특가 보러가기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
              </div>
            </SwiperSlide>
          </Swiper>
          <div className="promotion_btn_wrap">
            <div ref={prevRef} className="slide_prev"><img src={Promotionslidearrowleft} alt="이전버튼"/></div>
            <div ref={nextRef} className="slide_next"><img src={Promotionslidearrowright} alt="다음버튼"/></div>
          </div>
        </article>
        <div className='button more_btn'>기획전 전체 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
      </section>
    </>
  )
}

export default Contents04