import React, { useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {
  INITIAL_REORDER_ITEMS,
  REORDER_ICONS,
} from '../data/ReorderData';

function renderTitleLines(title) {
  if (Array.isArray(title)) {
    const [firstLine = '', secondLine = ''] = title;
    return (
      <>
        {firstLine}
        {secondLine && (
          <>
            <br />
            {secondLine}
          </>
        )}
      </>
    );
  }
  return title;
}

function Contents01({ items: externalItems, onCartClick }) {
  const [reorderItems] = useState(INITIAL_REORDER_ITEMS);
  const listItems = externalItems ?? reorderItems;

  const handleCart = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    if (onCartClick) {
      onCartClick(item);
    }
  };

  return (
    <>
      <section className="section_wrap contents01">
        <article className="title_wrap">
          <h2 className="section_title">이 상품, 구매할 때 되지 않으셨나요?</h2>
          <p className="txt_p">
            고객님이 자주 구매하신 상품의 주기예요.<br className='pc_hidden display_show_768'/> 놓치지 말고 간편하게 챙겨보세요!
          </p>
        </article>

        <article className="contents_slide_wrap">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.2}
            loop={listItems.length > 5}
            autoplay={{ delay: 3000 }}
            pagination={{ type: 'bullets', clickable: true }}
            scrollbar={{ draggable: true }}
            className="contents_slide01"
            breakpoints={{
            768: {
              slidesPerView: 3,
              spaceBetween: 12,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 14,
            },
            1360: {
              slidesPerView: 5,
              spaceBetween: 16,
            },
          }}
          >
            {listItems.map((item) => (
              <SwiperSlide key={item.id}>
                <Link to={item.path} className="slide_link">
                  <div className="img_box">
                    <span className="rocket_badge">
                      <img src={REORDER_ICONS.rocket} alt={REORDER_ICONS.rocketAlt} />
                    </span>
                    <img src={item.img} alt={item.alt} />
                    <div className="buy_count_badge">
                      <span className="buy_count">{item.buyCount}</span>회 구매
                    </div>
                  </div>

                  <div className="text_box">
                    <div className="info_box top">
                      <p className="txt_p">{renderTitleLines(item.title)}</p>
                    </div>
                    <div className="info_box bottom">
                      <div className="txt_p">
                        <img src={REORDER_ICONS.star} alt={REORDER_ICONS.starAlt} />
                        <span className="rating_score">{item.rating}</span>
                        <span className="review_count">{item.reviewCount}</span>
                      </div>
                      <div className="price_info">
                        <strong className="price discount">
                          {item.price} <span className="price_won">원</span>
                        </strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="button cart_btn"
                      onClick={(e) => handleCart(e, item)}
                    >
                      <img src={REORDER_ICONS.cart} alt={REORDER_ICONS.cartAlt} />
                      담기
                    </button>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </article>
      </section>
    </>
  );
}

export default Contents01;
