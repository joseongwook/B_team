// [역할] 전체 상품에서 조건에 맞는 상품만 골라 정렬합니다.
// [흐름] 같은 필터 안에서는 하나만 맞아도 되고 서로 다른 필터는 모두 맞아야 합니다.

const isRatingFilter = name => /(평점|별점|rating)/i.test(name || '');


const matchesRatingOption = (rating, label) => {
  // [검증] 평점 구간은 시작값만 포함해 경계에 있는 상품이 두 구간에 중복되지 않게 합니다.
  const numbers = (String(label).match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (numbers.length >= 2 && /~|～|〜|부터.*까지|[-–—]/.test(label)) {
    return rating >= numbers[0] && rating < numbers[1];
  }
  if (numbers.length !== 1) return false;
  if (/초과|(^|[^<])>(?![=])/.test(label)) return rating > numbers[0];
  if (/이상|부터|>=|≥/.test(label)) return rating >= numbers[0];
  if (/이하|미만|<|≤/.test(label)) {
    return /미만|(^|[^>])<(?![=])/.test(label) ? rating < numbers[0] : rating <= numbers[0];
  }
  return rating === numbers[0];
};

export function filterProducts(products, selectedFilters, delivery, sortOption, keyword = '') {
  const words = keyword.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const priceRange = selectedFilters.find(filter => filter.id === 'price-range');
  const selectedByFilter = new Map();
  for (const filter of selectedFilters) {
    if (!filter.filterId) continue;
    if (!selectedByFilter.has(filter.filterId)) selectedByFilter.set(filter.filterId, []);
    selectedByFilter.get(filter.filterId).push(filter);
  }
  const groups = Array.from(selectedByFilter.entries());
  const filteredProducts = products.filter((item) => {
    if (words.length) {
      const text = [item.brand, item.name].join(' ').toLowerCase();
      if (!words.every(word => text.includes(word))) return false;
    }
    if (delivery && (Number(item.shippingType) || 4) !== delivery) return false;
    if (priceRange && (Number(item.price) < priceRange.min || Number(item.price) > priceRange.max)) return false;
    return groups.every(([filterId, selections]) => {
      if (isRatingFilter(selections[0].group)) {
        const rating = Number(item.rating) || 0;
        return selections.some(selection => matchesRatingOption(rating, selection.label));
      }

      return (item.filter_values || []).some(filterValue => (
        Number(filterValue.id) === Number(filterId)
        && selections.some(selection => Number(selection.optionId) === Number(filterValue.option_id))
      ));
    });
  });

  // [설명] 상품 정렬
  if (sortOption === "추천순") return filteredProducts;
  return filteredProducts.sort((a, b) => {
    switch (sortOption) {

      case '낮은가격순':
        return Number(a.price) - Number(b.price);

      case '높은가격순':
        return Number(b.price) - Number(a.price);

      case '할인율순':
        return Number(b.discount_rate) - Number(a.discount_rate);

      // [설명] 신상품순 추가
      case '신상품순':
        return new Date(b.create_date) - new Date(a.create_date)
          || b.id - a.id;

      // [설명] 판매량순 추가
      case '판매량순':
        return Number(b.sales_count) - Number(a.sales_count);

      default:
        return 0;
    }
  });
}
