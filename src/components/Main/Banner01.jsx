// [역할] 와우 멤버십 안내 문구와 이미지를 지정합니다.
// [흐름] PromotionBanner가 화면 크기에 맞는 이미지를 보여 줍니다.

import PromotionBanner from './PromotionBanner';
import desktop from '../images/main/main_banner_blue.jpg';
import mobile from '../images/main/m_main_banner_blue.jpg';

export default function Banner01() {
  return (
    <PromotionBanner to="/sub/membership" desktop={desktop} mobile={mobile} message="내일 도착하는 로켓배송, 와우로 시작하세요" action="와우 멤버십 혜택 보기"/>
  );
}
