// [역할] 이전 유아용품 예시의 내보내기 형식을 유지합니다.
// [흐름] 원본과 달랐던 첫 상품만 복사해 변경하고 나머지 상품은 공유합니다.

import { DIAPER_ITEMS as items } from './FamilyData';
export { FAMILY_ICONS } from './FamilyData';

// [데이터] 이전 예시에서는 첫 상품에도 장바구니 버튼을 표시합니다.
export const DIAPER_ITEMS = items.map(item =>
  item.id === 'diaper-01' ? { ...item, hasCart: true } : item
);
