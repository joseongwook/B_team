// [역할] 메인 화면의 배너와 상품 영역을 순서대로 배치합니다.
// [흐름] 재구매 목록과 담기 함수를 Contents01에 전달합니다.

import React, { useEffect, useState } from 'react';
import apiClient from '../apiClient';
import useAddToCart from '../components/Common/useAddToCart';
import MainSlide from '../components/Main/MainSlide';
import Contents01 from '../components/Main/Contents01';
import Contents02 from '../components/Main/Contents02';
import Contents03 from '../components/Main/Contents03';
import Banner01 from '../components/Main/Banner01';
import Banner02 from '../components/Main/Banner02';
import Contents04 from '../components/Main/Contents04';
import Contents05 from '../components/Main/Contents05';
import Contents06 from '../components/Main/Contents06';
import Contents07 from '../components/Main/Contents07';

function Main() {
  const [reorderItems, setReorderItems] = useState([]);

  const { handleCartAdd, loading, isAddingCart } = useAddToCart();

  // [조회] 유아용품 분류에서 재구매 상품을 최대 10개 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    apiClient.get('/api/main/reorder', {
      params: { limit: 10, categoryId: 72 },
      signal: controller.signal,
    }).then(({ data }) => {
      const items = Array.isArray(data) ? data : data?.data;
      if (!controller.signal.aborted && Array.isArray(items)) setReorderItems(items);
    }).catch(error => {
      if (!controller.signal.aborted) console.error('재구매 상품 조회 실패', error);
    });
    return () => controller.abort();
  }, []);

  return (
    <>
      <main>
        <MainSlide />
        <Contents01 items={reorderItems} onCartClick={handleCartAdd} busy={loading || isAddingCart} />
        <Contents02 />
        <Contents03 />
        <Banner01 />
        <Contents04 />
        <Contents05 />
        <Banner02 />
        <Contents06 />
        <Contents07 />
      </main>
    </>
  );
}

export default Main;
