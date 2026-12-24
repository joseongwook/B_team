// [역할] 인기 특가 안내 문구와 이미지를 지정합니다.
// [흐름] PromotionBanner에 특가 페이지 주소와 링크 문구를 전달합니다.

import PromotionBanner from './PromotionBanner';
import desktop from '../images/main/main_banner_coral.jpg';
import mobile from '../images/main/m_main_banner_coral.jpg';

export default function Banner02() {
  return (
    <PromotionBanner to="/sub/bestsale" desktop={desktop} mobile={mobile} message="지금 가장 핫한 인기 상품 최대 70% 특가" action="인기상품 특가 전체 보기"/>
  );
}
