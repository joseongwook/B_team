import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useShopData } from '../Common/shopData';
import Contents02 from './Contents02';

jest.mock('../Common/shopData', () => ({
  useShopData: jest.fn(),
  shippingBadge: () => null,
}));
jest.mock('react-router', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}));

test.each([
  [{}, '할인 상품을 불러오는 중입니다.'],
  [{ error: '조회 실패' }, /불러오지 못했습니다/],
  [{ data: [] }, '현재 할인 상품이 없습니다.'],
  [{ data: [{ discount_rate: 0 }] }, '현재 할인 상품이 없습니다.'],
])('조회 상태에 따라 예시 상품 없이 안내한다 (%j)', (result, message) => {
  useShopData.mockReturnValue(result);
  render(<Contents02 />);
  expect(screen.getByText(message)).toBeTruthy();
  expect(screen.getAllByRole('link')).toHaveLength(1);
});

test('탭별 조회 및 전체보기와 상품 상세에 같은 분류 번호를 사용한다', () => {
  useShopData.mockReturnValue({ data: [
    { id: 123, name: '상품', discount_rate: 10, original_price: 1000, price: 900 },
  ] });
  render(<Contents02 />);
  for (const [label, id] of [['뷰티', 11], ['식품', 31], ['주방', 21], ['가전', 41], ['유아용품', 72]]) {
    fireEvent.click(screen.getByText(label));
    expect(useShopData).toHaveBeenLastCalledWith(`/api/main/sale?categoryId=${id}&limit=8`);
    expect(screen.getByText(`${label} 전체보기`).getAttribute('href')).toBe(`/sub/productList/${id}`);
    expect(screen.getByText('상품').closest('a').getAttribute('href')).toBe(`/sub/productDetail/123?category=${id}`);
  }
});
