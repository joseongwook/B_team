// [역할] 여러 화면에서 서버 조회와 상품 표시 규칙을 공유합니다.
// [흐름] 주소나 사용자, 재시도 횟수가 달라지면 앞선 조회 결과가 새 화면에 섞이지 않도록 합니다.

import { hasDiscount } from './pricing';
import { useEffect, useState } from 'react';
import apiClient from '../../apiClient';
import rocket from '../../assets/images/rocket.svg';
import fresh from '../../assets/images/rocket_fresh.svg';

export function useShopData(path, uid) {
  const [attempt, setAttempt] = useState(0);
  const retry = () => setAttempt(n => n + 1);
  const [result, setResult] = useState({});
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    const { signal } = controller;
    apiClient.get(path, { signal }).then(({ data }) => {
      if (data == null || data === '') throw new Error('Empty response');
      if (!signal.aborted) setResult({ path, uid, attempt, data });
    }).catch(error => {
      if (!signal.aborted) setResult({
        path, uid, attempt, error: error.response?.data?.message || '정보를 불러오지 못했습니다.',
      });
    });
    return () => controller.abort();
  }, [path, uid, attempt]);
  return result.path === path && result.uid === uid && result.attempt === attempt
    ? { ...result, retry } : { retry };
}

export function imageUrl(path) {
  if (!path) return undefined;
  return new URL(path, apiClient.defaults.baseURL).href;
}

export function discountRate(original, price) {
  return hasDiscount(original, price) ? Math.round((1 - price / original) * 100) : 0;
}

export function shippingBadge(type, className) {
  if (type === 1) return <img className={className} src={rocket} alt="로켓배송" />;
  if (type === 2) return <img className={className} src={fresh} alt="로켓프레시" />;
  return null;
}
