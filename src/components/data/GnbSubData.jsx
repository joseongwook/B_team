// [역할] 상단 메뉴의 하위 분류를 정의합니다.
// [흐름] Header에서 메뉴 순서에 따라 하위 항목을 표시합니다.

export const GnbSubMenus = [
  {
    id: 'fashion',
    title: '패션',
    path: '/sub/productList/1',
    subItems: [
      { label: '뷰티', path: '/sub/productList/11' },
      { label: '의류', path: '/sub/productList/12' },
      { label: '잡화', path: '/sub/productList/13' },
    ],
  },
  {
    id: 'living',
    title: '리빙',
    path: '/sub/productList/2',
    subItems: [
      { label: '주방', path: '/sub/productList/21' },
      { label: '생활', path: '/sub/productList/22' },
      { label: '홈 인테리어', path: '/sub/productList/23' },
    ],
  },
  {
    id: 'food',
    title: '식품',
    path: '/sub/productList/3',
    subItems: [
      { label: '식품', path: '/sub/productList/31' },
      { label: '건강 식품', path: '/sub/productList/32' },
    ],
  },
  {
    id: 'digital',
    title: '디지털',
    path: '/sub/productList/4',
    subItems: [
      { label: '가전', path: '/sub/productList/41' },
      { label: '디지털', path: '/sub/productList/42' },
    ],
  },
  {
    id: 'mobility',
    title: '모빌리티',
    path: '/sub/productList/5',
    subItems: [
      { label: '자동차 용품', path: '/sub/productList/51' },
      { label: '오토바이', path: '/sub/productList/52' },
    ],
  },
  {
    id: 'hobby',
    title: '취미',
    path: '/sub/productList/6',
    subItems: [
      { label: '도서·음반·DVD', path: '/sub/productList/61' },
      { label: '완구·문구·오피스', path: '/sub/productList/62' },
      { label: '스포츠·레저·헬스', path: '/sub/productList/63' },
    ],
  },
  {
    id: 'family',
    title: '패밀리',
    path: '/sub/productList/7',
    subItems: [
      { label: '출산 용품', path: '/sub/productList/71' },
      { label: '유아 용품', path: '/sub/productList/72' },
      { label: '반려동물 용품', path: '/sub/productList/73' },
    ],
  },
  {
    id: 'rocket',
    title: '쿠팡로켓',
    path: '/sub/productList/8',
    subItems: [
      { label: '로켓배송', path: '/sub/productList/81' },
      { label: '로켓프레시', path: '/sub/productList/82' },
      { label: '로켓직구', path: '/sub/productList/83' },
    ],
  },
];