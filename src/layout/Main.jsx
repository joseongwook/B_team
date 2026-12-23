import React, { useEffect, useState } from 'react';
import apiClient from '../apiClient';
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

useEffect(() => {
  let ignore = false;

  apiClient
    .get('/api/main/reorder', {
      params: {
        limit: 10,
        categoryId: 72, // 유아 용품[cite: 5]
      },
    })
    .then((res) => {
      if (ignore) return;
      const list = Array.isArray(res.data) ? res.data : res.data?.data;
      if (Array.isArray(list)) {
        setReorderItems(list);
      }
    })
    .catch((err) => {
      console.error('메인 재구매 상품 조회 실패:', err);
    });

  return () => {
    ignore = true;
  };
}, []);

  const handleCartClick = (item) => {
    console.log('담기:', item);
  };

  return (
    <>
      <main>
        <MainSlide />
        <Contents01 items={reorderItems} onCartClick={handleCartClick} />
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
