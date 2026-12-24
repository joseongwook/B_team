// [역할] 메인 배너의 공통 구조를 그립니다.
// [흐름] 문구가 이동 목적을 설명하므로 장식 이미지에는 빈 대체 문구를 사용합니다.

import { Link } from 'react-router';

export default function PromotionBanner({ to, desktop, mobile, message, action }) {
  return (
    <section className="banner_wrap blue">
      <h2 className="blind">{action}</h2>
      <Link to={to}>
        <div className="img_box">
          <img className="display_none_768" src={desktop} alt="" />
          <img className="pc_hidden display_show_768" src={mobile} alt="" />
          <div className="text_box">
            <p className="txt_p">{message}</p>
            <span className="txt_span">{action} <i className="fa-solid fa-chevron-right right_arrow" aria-hidden="true" /></span>
          </div>
        </div>
      </Link>
    </section>
  );
}
