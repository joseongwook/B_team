// [역할] 장바구니와 결제 화면이 같은 구매 조건과 계산법을 사용하게 합니다.
// [흐름] 주문 가능 여부, 이전 선택과의 일치 여부, 총액 계산을 각각 분리했습니다.

export function canPurchase(item) {
  return Boolean(item?.available) && Number.isSafeInteger(item.quantity) &&
    item.quantity > 0 && Number.isSafeInteger(Number(item.stock)) &&
    item.quantity <= Number(item.stock) && item.price != null &&
    String(item.price).trim() !== '' && Number.isSafeInteger(Number(item.price)) && Number(item.price) >= 0;
}

// [검증] 같은 행이어도 옵션, 배송 방식, 수량, 가격이 바뀌었다면 다시 확인합니다.
export function matchesCartItem(row, selected) {
  return canPurchase(row) && row.id === selected?.id && row.optionId === selected.optionId &&
    row.deliveryType === selected.deliveryType && row.quantity === selected.quantity &&
    Number(row.price) === Number(selected.price);
}

export function orderTotals(items) {
  return items.reduce(({ total, discount }, item) => {
    const price = Number(item.price);
    const original = Number(item.originalPrice);
    // [계산] 정상가가 없거나 더 낮으면 할인액은 0원입니다.
    const saving = Number.isFinite(original) && original > price ? original - price : 0;
    return {
      total: total + price * item.quantity,
      discount: discount + saving * item.quantity,
    };
  }, { total: 0, discount: 0 });
}
