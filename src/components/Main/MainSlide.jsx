// [역할] 메인 상단의 행사 이미지를 순환합니다.
// [흐름] 현재 슬라이드 위치와 재생 상태에 맞춰 조작 버튼을 표시합니다.

import React,{useRef, useState} from 'react'
import '../styles/main.css'
import {Swiper, SwiperSlide} from 'swiper/react'
import {Pagination, Navigation, Autoplay, Scrollbar} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Mainslideimg01 from '../images/main/main_slide_img01.jpg';
import Mainslideimg02 from '../images/main/main_slide_img02.jpg';
import Mainslideimg03 from '../images/main/main_slide_img03.jpg';
import Mainslideimg04 from '../images/main/main_slide_img04.jpg';
import Mainslideimg05 from '../images/main/main_slide_img05.jpg';
import Mainslideimg06 from '../images/main/main_slide_img06.png';
import Mainslideimg07 from '../images/main/main_slide_img07.png';
import Mainslideimg08 from '../images/main/main_slide_img08.png';


import Categoryimg01 from '../images/main/category_menu01.png'
import Categoryimg02 from '../images/main/category_menu02.png'
import Categoryimg03 from '../images/main/category_menu03.png'
import Categoryimg04 from '../images/main/category_menu04.png'
import Categoryimg05 from '../images/main/category_menu05.png'
import Categoryimg06 from '../images/main/category_menu06.png'
import Categoryimg07 from '../images/main/category_menu07.png'

import Mainslidearrowright from '../images/main/main_slide_arrow_right.png'
import Mainslidearrowleft from '../images/main/main_slide_arrow_left.png'
import PauseImg from '../images/main/main_slide_pause.png'
import PlayImg from '../images/main/main_slide_play.png'

function MainSlide() {
  const swiperRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleToggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) return;

    if (isPlaying) {
      swiper.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiper.autoplay.start();
      setIsPlaying(true);
    }
  };

  return (
    <section className="section_wrap main_slide_wrap">
      <h2 className="section_title blind">메인슬라이드</h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, Scrollbar]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={16} // [설명] 슬라이드간격
        slidesPerView={1.3} // [설명] 보여지는 슬라이드 개수
        centeredSlides={true} //
        loop={true}
        navigation={{
          prevEl: '.main_slide_btn_wrap .slide_prev',
          nextEl: '.main_slide_btn_wrap .slide_next',
        }}
        autoplay={{ delay: 2500, disableOnInteraction: false }} // [설명] 자동슬라이드시간
        scrollbar={{ draggable: true }}
        pagination={{
          type: 'fraction',
          el: '.main_slide_btn_wrap .pagination_box',
          formatFractionCurrent: (number) => String(number).padStart(2, '0'),
          formatFractionTotal: (number) => String(number).padStart(2, '0'),
          renderFraction: (currentClass, totalClass) => {
            return `<span class="${currentClass}"></span><span class="${totalClass}"></span>`;
          },
        }}
        className="main_slide" // [설명] 슬라이드서식 적용하고 싶으면 작성하기
        breakpoints={{
        768: {
          slidesPerView: 2.4,
          spaceBetween: 12,
        },
        1024: {
          slidesPerView: 3.5,
          spaceBetween: 14,
        },
        1360: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
      }}
      >
        <SwiperSlide>
          <img src={Mainslideimg01} alt="슬라이드01" />
          <div className="text_box">
            <p className="txt_p">
              <span className="txt_span">산지직송 신선 과일</span>
              <br />
              이번 주 최저가 도전! 월간특가
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide className='slide_meat'>
          <img src={Mainslideimg02} alt="슬라이드02" />
          <div className="text_box">
            <p className="txt_p">
              <span className="txt_span">엄선된 프리미엄 정육</span>
              <br />
              한우·수입육 최대 50% 할인
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <img src={Mainslideimg06} alt="슬라이드06" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Mainslideimg03} alt="슬라이드03" />
          <div className="text_box">
            <p className="txt_p">
              <span className="txt_span">시원하게 즐기는 음료·간식</span>
              <br />
              인기 브랜드 타임세일 워크
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <img src={Mainslideimg04} alt="슬라이드04" />
          <div className="text_box">
            <p className="txt_p">
              <span className="txt_span">꼭 필요한 생필품 모음</span>
              <br />
              쟁여두기 좋은 파격 특가전
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <img src={Mainslideimg07} alt="슬라이드07" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Mainslideimg05} alt="슬라이드05" />
          <div className="text_box">
            <p className="txt_p">
              <span className="txt_span">우리 아이를 위한 특별 선물</span>
              <br />
              완구·유아동 기획전 오픈
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <img src={Mainslideimg08} alt="슬라이드08" />
        </SwiperSlide>
      </Swiper>

      <div className="main_slide_btn_wrap">
        <div className="slide_prev"><img src={Mainslidearrowleft} alt="이전버튼"/></div>
        <div className="pagination_box"></div>
        <div className="slide_next"><img src={Mainslidearrowright} alt="다음버튼"/></div>
        <div className="slide_toggle" onClick={handleToggleAutoplay}>
          {isPlaying ? <img src={PauseImg} alt="일시정지" /> : <img src={PlayImg} alt="재생" />}
        </div>
      </div>

      <div className="category_list_wrap">
        <ul className="category_list">
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg01} alt="카테고리이미지" />
            </div>
            <span className="txt_span">내몸 챙기는 건강식</span>
          </li>
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg02} alt="카테고리이미지" />
            </div>
            <span className="txt_span">우리 아이 간식</span>
          </li>
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg03} alt="카테고리이미지" />
            </div>
            <span className="txt_span">마음을 전하는 선물</span>
          </li>
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg04} alt="카테고리이미지" />
            </div>
            <span className="txt_span">오늘의 발견</span>
          </li>
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg05} alt="카테고리이미지" />
            </div>
            <span className="txt_span">올 겨울도 따뜻하게</span>
          </li>
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg06} alt="카테고리이미지" />
            </div>
            <span className="txt_span">쿠팡 플레이</span>
          </li>
          <li onClick={() => alert('준비중입니다.😭')}>
            <div className="img_wrap">
              <img src={Categoryimg07} alt="카테고리이미지" />
            </div>
            <span className="txt_span">쿠팡 트레블</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default MainSlide;