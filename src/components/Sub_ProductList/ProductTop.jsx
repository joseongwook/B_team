// [역할] 상품 목록 위에 현재 카테고리 경로를 표시합니다.
// [흐름] 상위 분류로 이동할 때는 이전 하위 탭 번호를 주소에서 제거합니다.

import React from 'react';
import { Link, useSearchParams } from 'react-router';
import Banner01 from '../images/product_list/product_category_banner01.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Scrollbar, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

function ProductTop({ currentCategory, rootId, categoryTab }) {
  const [params] = useSearchParams();
  const search = new URLSearchParams(params);
  search.delete('categoryId');
  const path = [];
  if (currentCategory) {
    const { familyId, familyName, parentId, parentName, name } = currentCategory;
    path.push({ id: familyId, name: familyName });
    if (categoryTab || rootId === parentId) {
      path.push({ id: parentId, name: parentName });
    }
    if (categoryTab) path.push({ id: categoryTab, name });
  }
  if (!categoryTab) path.push({ id: 0, name: '전체' });

  return (
    <article className='product_list_wrap top'>
      <div className='title_wrap'>
        <h2 className='section_title'>{currentCategory?.familyName || '전체 상품'}</h2>
        <div className='category_path_box'>
          <nav className='path' aria-label="현재 카테고리">
            <ul className='path_list'>
              {path.map(({ id, name }, index) => (
                <React.Fragment key={id}>
                  {index > 0 && <li className="list_item path_arrow" aria-hidden="true">
                    <i className="fa-solid fa-chevron-right right_arrow" />
                  </li>}
                  {index === path.length - 1 ? (
                    <li className="list_item on" aria-current="page">{name}</li>
                  ) : (
                    <li className="list_item">
                      <Link to={{ pathname: '/sub/productList/' + id, search: search.toString() }}>{name}</Link>
                    </li>
                  )}
                </React.Fragment>
              ))}
            </ul>
          </nav>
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
