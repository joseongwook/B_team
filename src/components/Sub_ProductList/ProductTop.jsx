import React from 'react';
import Banner01 from '../images/product_list/product_category_banner01.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Scrollbar, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

function ProductTop({ currentCategory }) {
  return (
    <article className='product_list_wrap top'>
      <div className='title_wrap'>
        <h2 className='section_title'>패밀리</h2>
        <div className='category_path_box'>
          <div className='path'>
            <ul className='path_list'>
              <li className='list_item'><a href="#none" title="">패밀리</a></li>
              <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
              <li className='list_item'><a href="#none" title="">{currentCategory?.parentName || '유아용품'}</a></li>
              <li className='list_item path_arrow'><i className='fa-solid fa-chevron-right right_arrow'></i></li>
              <li className='list_item on'>
                <a href="#none" title="">{currentCategory?.breadcrumb || '전체'}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className='category_banner_wrap'>
          <Swiper modules={[Pagination, Autoplay, Scrollbar, EffectFade]} effect="fade" fadeEffect={{ crossFade: true }} spaceBetween={16} slidesPerView={1} loop={true} autoplay={{ delay: 3000 }} pagination={{ type: 'bullets', clickable: true }} scrollbar={{ draggable: true }} className='product_list_category_slide01'>
            <SwiperSlide>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                  노브랜드1<br />팬티형 아기기저귀
                  <span className='txt_span'>Baby pull up Diapers</span>
                </p>
              </div>
              <div className='img_box'>
                <img src={Banner01} alt="유아용품" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                  노브랜드2<br />팬티형 아기기저귀
                  <span className='txt_span'>Baby pull up Diapers</span>
                </p>
              </div>
              <div className='img_box'>
                <img src={Banner01} alt="유아용품" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                  노브랜드3<br />팬티형 아기기저귀
                  <span className='txt_span'>Baby pull up Diapers</span>
                </p>
              </div>
              <div className='img_box'>
                <img src={Banner01} alt="유아용품" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span'>브랜드가 아니다. 소비자다.</span>
                  노브랜드4<br />팬티형 아기기저귀
                  <span className='txt_span'>Baby pull up Diapers</span>
                </p>
              </div>
              <div className='img_box'>
                <img src={Banner01} alt="유아용품" />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </article>
  );
}

export default ProductTop;
