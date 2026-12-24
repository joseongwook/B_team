// [역할] 할인가를 표시할지 판단합니다.
// [흐름] 메인 예시의 쉼표와 원 단위를 제거한 뒤 정상가와 판매가를 숫자로 비교합니다.

export function hasDiscount(original, price) {
  return Number(original) > Number(price);
}

// [설명] 메인 상품 데이터에는 쉼표와 '원'이 포함된 가격 문자열이 들어온다.
function parseWon(value) {
  return Number(String(value).replace(/[,원\s]/g, ''));
}

export function hasMainDiscount(item) {
  return hasDiscount(parseWon(item.cost), parseWon(item.discountPrice));
}
