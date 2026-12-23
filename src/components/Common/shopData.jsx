import { hasDiscount } from './pricing';
import { useEffect, useState } from 'react';
import apiClient from '../../apiClient';
import rocket from '../../assets/images/rocket.svg';
import fresh from '../../assets/images/rocket_fresh.svg';

export function useShopData(path, uid) {
  const [result, setResult] = useState({});
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    const { signal } = controller;
    apiClient.get(path, { signal }).then(({ data }) => {
      if (!signal.aborted) setResult({ path, uid, data });
    }).catch(error => {
      if (!signal.aborted) setResult({
        path, uid, error: error.response?.data?.message || '정보를 불러오지 못했습니다.',
      });
    });
    return () => controller.abort();
  }, [path, uid]);
  return result.path === path && result.uid === uid ? result : {};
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
