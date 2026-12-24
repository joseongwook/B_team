// [역할] 검색 주소에서 검색어를 읽습니다.
// [흐름] 앞뒤 공백을 지운 q 값을 ProductList에 넘겨 기존 목록과 정렬 기능을 재사용합니다.

import { useSearchParams } from 'react-router';
import ProductList from './ProductList';

export default function ProductSearchList() {
  const [params] = useSearchParams();
  const keyword = params.get('q')?.trim() || '';
  return <ProductList keyword={keyword} />;
}
