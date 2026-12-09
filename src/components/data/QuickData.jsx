import BestFamily01 from '../images/main/best_prd_family_img01.jpg';
import BestFashion02 from '../images/main/best_prd_img02.jpg';
import BestLiving03 from '../images/main/best_prd_living_img03.jpg';
import BestFood04 from '../images/main/best_prd_food_img04.jpg';



// 디폴트 빈 상태용
export const INITIAL_RECENT_ITEMS = [];

// 스와이퍼 테스트용 샘플 데이터 (주석 풀었다가 다시 주석 처리하면서 확인)
export const DEMO_RECENT_ITEMS = [
  {
    id: 'recent-01',
    img: BestFamily01,
    alt: '고양이 두더지 스크래쳐 장난감놀이',
    title: ['고양이 두더지 스크래쳐', '장난감놀이 보드'],
    price: '16,700',
  },
  {
    id: 'recent-02',
    img: BestFashion02,
    alt: '프리미엄 울 블렌드 카디건',
    title: ['프리미엄 울 블렌드', '카디건 (다크 네이비)'],
    price: '42,800',
  },
  {
    id: 'recent-03',
    img: BestLiving03,
    alt: '송월 호텔수건 슈슈 5장',
    title: ['송월 호텔수건 슈슈', '130g 30수 5장'],
    price: '15,900',
  },
];

// 로그인 시 보여줄 자주 산 상품 샘플
export const FREQUENT_ITEMS = [
  {
    id: 'frequent-01',
    img: BestFood04,
    alt: '롯데 빈츠 204g',
    title: ['롯데 빈츠', '204g'],
    price: '4,980',
  },
  {
    id: 'frequent-02',
    img: BestLiving03,
    alt: '송월 호텔수건 슈슈 5장',
    title: ['송월 호텔수건 슈슈', '130g 30수 5장'],
    price: '15,900',
  },
];
