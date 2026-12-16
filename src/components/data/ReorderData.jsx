import iconStar from '../../assets/images/star_icon.svg';
import RoketDelivery from '../../assets/images/rocket.svg';
import CartIcon from '../../assets/images/cart_icon_bk.svg';

import MainReorderimg01 from '../images/main/main_reorder_img01.jpg';
import MainReorderimg02 from '../images/main/main_reorder_img02.jpg';
import MainReorderimg03 from '../images/main/main_reorder_img03.jpg';
import MainReorderimg04 from '../images/main/main_reorder_img04.jpg';
import MainReorderimg05 from '../images/main/main_reorder_img05.jpg';
import MainReorderimg06 from '../images/main/main_reorder_img06.jpg';
import MainReorderimg07 from '../images/main/main_reorder_img07.jpg';
import MainReorderimg08 from '../images/main/main_reorder_img08.jpg';

export const REORDER_TARGET_PATH = 'sub/product_detail_baby';

export const REORDER_ICONS = {
  rocket: RoketDelivery,
  rocketAlt: '로켓프레시',
  star: iconStar,
  starAlt: '별점아이콘',
  cart: CartIcon,
  cartAlt: '카트아이콘',
};

export const INITIAL_REORDER_ITEMS = [
  {
    id: 'reorder-01',
    img: MainReorderimg01,
    alt: '유아용품',
    buyCount: 14,
    title: ['[스와들업] 신생아 출산선물', '꿀잠 필수품 기적의 속싸개'],
    rating: '4.1',
    reviewCount: '(9,428)',
    price: '48,720',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-02',
    img: MainReorderimg02,
    alt: '유아용품',
    buyCount: 2,
    title: ['[그린맘] 베이직 PPSU', '슬림 젖병 150ml'],
    rating: '4.6',
    reviewCount: '(3,428)',
    price: '16,310',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-03',
    img: MainReorderimg03,
    alt: '유아용품',
    buyCount: 5,
    title: ['[아가짱] 순면 밤부 아기 가제', '엠보 손수건 10장'],
    rating: '4.1',
    reviewCount: '(9,428)',
    price: '48,720',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-04',
    img: MainReorderimg04,
    alt: '유아용품',
    buyCount: 7,
    title: ['[네이쳐러브메레] 아기세탁세제', '리필형 1.3L 3개'],
    rating: '3.9',
    reviewCount: '(1,568)',
    price: '12,550',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-05',
    img: MainReorderimg05,
    alt: '유아용품',
    buyCount: 1,
    title: ['[아이팜] 신생아 아기욕조', '등받이 싱크대 유아욕조'],
    rating: '4.9',
    reviewCount: '(37)',
    price: '32,010',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-06',
    img: MainReorderimg06,
    alt: '유아용품',
    buyCount: 2,
    title: ['[벨몽] 뱀부코튼 신생아 속싸개', '아기블랭킷 아기이불'],
    rating: '4.1',
    reviewCount: '(9,428)',
    price: '48,720',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-07',
    img: MainReorderimg07,
    alt: '유아용품',
    buyCount: 22,
    title: ['[아가드] 베베 아기 목욕 가운', '유아 샤워 비치 타올'],
    rating: '5.0',
    reviewCount: '(1,728)',
    price: '36,460',
    path: REORDER_TARGET_PATH,
  },
  {
    id: 'reorder-08',
    img: MainReorderimg08,
    alt: '유아용품',
    buyCount: 14,
    title: ['[아망떼] 샤이닝스타 알러지케어', '유아토퍼 100x140'],
    rating: '4.3',
    reviewCount: '(1,428)',
    price: '24,900',
    path: REORDER_TARGET_PATH,
  },
];

export function addReorderItem(items, newItem) {
  return [...items, newItem];
}

export function updateReorderItem(items, itemId, patch) {
  return items.map((item) =>
    item.id === itemId ? { ...item, ...patch } : item
  );
}

export function deleteReorderItem(items, itemId) {
  return items.filter((item) => item.id !== itemId);
}
