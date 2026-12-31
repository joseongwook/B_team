// [역할] 재구매 상품을 가로로 넘겨 볼 수 있게 합니다.
// [흐름] 서버 상품이 없으면 예시를 보여 주고 실제 상품 번호가 있을 때만 담기 버튼을 표시합니다.

import React from 'react';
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

function formatPrice(price) {
  const num = Number(price);
  return Number.isFinite(num) ? num.toLocaleString('ko-KR') : price;
}

function Contents01({ items, onCartClick, busy }) {
  const hasProducts = Array.isArray(items) && items.length > 0;
  const listItems = hasProducts ? items : INITIAL_REORDER_ITEMS;

  return (
    <section className="section_wrap contents01">
      <article className="title_wrap">
        <h2 className="section_title">이 상품, 구매할 때 되지 않으셨나요?</h2>
        <p className="txt_p">
          고객님이 자주 구매하신 상품의 주기예요.
          <br className="pc_hidden display_show_768" /> 놓치지 말고 간편하게
          챙겨보세요!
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
            768: { slidesPerView: 3, spaceBetween: 12 },
            1024: { slidesPerView: 4, spaceBetween: 14 },
            1360: { slidesPerView: 5, spaceBetween: 16 },
          }}
        >
          {listItems.map((item) => {
            const imgSrc = item.image || item.img;
            const detailPath = item.path || `/sub/productDetail/${item.id}`;
            // [설명] 서버는 buy_count, 예시 배열은 buyCount라는 이름으로 구매 횟수를 보냅니다.
            const buyCount = item.buy_count ?? item.buyCount ?? 0;
            const reviewCount = item.review_count ?? item.reviewCount ?? 0;
            const isRocket = Boolean(
              item.rocket_delivery ?? item.rocketDelivery ?? (item.shippingType === 1)
            );
            const title = Array.isArray(item.title) ? item.title : (item.title ?? '').split(/\s*·\s*/);
            return (
              <SwiperSlide key={item.id}>
                <div className="slide_link">
                  <Link to={detailPath}>
                    <div className="img_box">
                      {isRocket && (
                        <span className="rocket_badge">
                          <img
                            src={REORDER_ICONS.rocket}
                            alt={REORDER_ICONS.rocketAlt}
                          />
                        </span>
                      )}
                      <img
                        src={imgSrc}
                        alt={item.alt || item.title || '상품 이미지'}
                        onError={(e) => {
                          if (item.img && e.currentTarget.src !== item.img) {
                            e.currentTarget.src = item.img;
                          }
                        }}
                      />
                      <div className="buy_count_badge">
                        <span className="buy_count">{buyCount}</span>회 구매
                      </div>
                    </div>
                  </Link>
                  <div className="text_box">
                    <div className="info_box top">
                      <p className="txt_p"><Link to={detailPath}>{renderTitleLines(title)}</Link></p>
                    </div>
                    <div className="info_box bottom">
                      <div className="txt_p">
                        <img
                          src={REORDER_ICONS.star}
                          alt={REORDER_ICONS.starAlt}
                        />
                        <span className="rating_score">{item.rating ?? 0}</span>
                        <span className="review_count">({reviewCount})</span>
                      </div>
                      <div className="price_info">
                        <strong className="price discount">
                          {formatPrice(item.price)}{' '}
                          <span className="price_won">원</span>
                        </strong>
                      </div>
                    </div>
                    {hasProducts && (
                      <button
                        type="button"
                        className="button cart_btn"
                        disabled={busy}
                        onClick={() => onCartClick(item.id)}
                      >
                        <img src={REORDER_ICONS.cart} alt="" />
                        담기
                      </button>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </article>
    </section>
  );
}

export default Contents01;
