export function hasDiscount(original, price) {
  return Number(original) > Number(price);
}

// 메인 상품 데이터에는 쉼표와 '원'이 포함된 가격 문자열이 들어온다.
function parseWon(value) {
  return Number(String(value).replace(/[,원\s]/g, ''));
}

export function hasMainDiscount(item) {
  return hasDiscount(parseWon(item.cost), parseWon(item.discountPrice));
}
