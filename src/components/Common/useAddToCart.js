// [역할] 로그인 확인과 장바구니 추가를 한 곳에서 처리합니다.
// [흐름] pending은 화면이 다시 그려지기 전에도 연속 클릭을 막고 finally에서 해제합니다.

import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import apiClient from '../../apiClient';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

export default function useAddToCart() {
  const navigate = useNavigate();
  const { loading, isLoggedIn } = useCustomerAuth();
  const pending = useRef(false);
  const [isAddingCart, setIsAddingCart] = useState(false);

  const handleCartAdd = async (productId, quantity = 1, optionId) => {
    if (loading || pending.current) return;
    if (!isLoggedIn) {
      window.alert('로그인 후 장바구니를 이용해 주세요.');
      navigate('/login');
      return;
    }
    pending.current = true;
    setIsAddingCart(true);
    try {
      const { data } = await apiClient.post('/api/cart/items', { productId, q: quantity, optionId });
      window.alert(data.message || `장바구니에 상품 ${quantity}개를 담았습니다.`);
    } catch (error) {
      window.alert(error.response?.data?.message || '장바구니에 담지 못했습니다. 다시 시도해 주세요.');
      if (error.response?.status === 401) navigate('/login');
    } finally {
      pending.current = false;
      setIsAddingCart(false);
    }
  };

  return { loading, isAddingCart, handleCartAdd };
}
