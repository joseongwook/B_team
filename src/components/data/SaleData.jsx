import RoketDelivery from '../../assets/images/rocket.svg'; // 로켓프레시/로켓배송 아이콘 경로
import iconStar from '../../assets/images/star_icon.svg';      // 별점 아이콘 경로

import Sale_Beauty01 from '../images/main/sale_beauty_img01.jpg';
import Sale_Beauty02 from '../images/main/sale_beauty_img02.jpg';
import Sale_Beauty03 from '../images/main/sale_beauty_img03.jpg';
import Sale_Beauty04 from '../images/main/sale_beauty_img04.jpg';
import Sale_Beauty05 from '../images/main/sale_beauty_img05.jpg';
import Sale_Beauty06 from '../images/main/sale_beauty_img06.jpg';
import Sale_Beauty07 from '../images/main/sale_beauty_img07.jpg';
import Sale_Beauty08 from '../images/main/sale_beauty_img08.jpg';

import Sale_Food01 from '../images/main/sale_food_img01.jpg';
import Sale_Food02 from '../images/main/sale_food_img02.jpg';
import Sale_Food03 from '../images/main/sale_food_img03.jpg';
import Sale_Food04 from '../images/main/sale_food_img04.jpg';
import Sale_Food05 from '../images/main/sale_food_img05.jpg';
import Sale_Food06 from '../images/main/sale_food_img06.jpg';
import Sale_Food07 from '../images/main/sale_food_img07.jpg';
import Sale_Food08 from '../images/main/sale_food_img08.jpg';

import Sale_Kitchen01 from '../images/main/sale_kitchen_img01.jpg';
import Sale_Kitchen02 from '../images/main/sale_kitchen_img02.jpg';
import Sale_Kitchen03 from '../images/main/sale_kitchen_img03.jpg';
import Sale_Kitchen04 from '../images/main/sale_kitchen_img04.jpg';
import Sale_Kitchen05 from '../images/main/sale_kitchen_img05.jpg';
import Sale_Kitchen06 from '../images/main/sale_kitchen_img06.jpg';
import Sale_Kitchen07 from '../images/main/sale_kitchen_img07.jpg';
import Sale_Kitchen08 from '../images/main/sale_kitchen_img08.jpg';

import Sale_Digital01 from '../images/main/sale_digital_img01.jpg';
import Sale_Digital02 from '../images/main/sale_digital_img02.jpg';
import Sale_Digital03 from '../images/main/sale_digital_img03.jpg';
import Sale_Digital04 from '../images/main/sale_digital_img04.jpg';
import Sale_Digital05 from '../images/main/sale_digital_img05.jpg';
import Sale_Digital06 from '../images/main/sale_digital_img06.jpg';
import Sale_Digital07 from '../images/main/sale_digital_img07.jpg';
import Sale_Digital08 from '../images/main/sale_digital_img08.jpg';

import Sale_BabyProduct01 from '../images/main/sale_baby_img01.jpg';
import Sale_BabyProduct02 from '../images/main/sale_baby_img02.jpg';
import Sale_BabyProduct03 from '../images/main/sale_baby_img03.jpg';
import Sale_BabyProduct04 from '../images/main/sale_baby_img04.jpg';
import Sale_BabyProduct05 from '../images/main/sale_baby_img05.jpg';
import Sale_BabyProduct06 from '../images/main/sale_baby_img06.jpg';
import Sale_BabyProduct07 from '../images/main/sale_baby_img07.jpg';
import Sale_BabyProduct08 from '../images/main/sale_baby_img08.jpg';

export const SALE_ICONS = {
  rocket: RoketDelivery,
  star: iconStar,
};

function createPlaceholderItems(category, prefix, images, alt) {
  return images.map((img, i) => {
    const num = String(i + 1).padStart(2, '0');
    return {
      id: `${prefix}-${num}`,
      category,
      img,
      alt,
      discount: 0,
      title: [`${alt} 상품 ${i + 1}`, ''],
      cost: '0 원',
      rating: '0.0',
      reviewCount: '(0)',
      discountPrice: '0',
    };
  });
}

export const INITIAL_SALE_TABS = [
  {
    id: 'beauty',
    label: '뷰티',
    moreText: '뷰티 전체보기',
    items: [
      {
        id: 'beauty-01',
        category: 'beauty',
        img: Sale_Beauty01,
        alt: '뷰티이미지',
        discount: 45,
        title: ['클리오 베일 틴트 & 치크 팔레트 세트', '01호 누드 블랭킷'],
        cost: '47,000 원',
        rating: '4.8',
        reviewCount: '(2,511)',
        discountPrice: '24,500',
      },
      {
        id: 'beauty-02',
        category: 'beauty',
        img: Sale_Beauty02,
        alt: '뷰티이미지',
        discount: 25,
        title: ['조율 아쿠아 선에센스 무기자차', '100ml + 50ml 기획세트'],
        cost: '24,300 원',
        rating: '4.1',
        reviewCount: '(1,258)',
        discountPrice: '18,200',
      },
      {
        id: 'beauty-03',
        category: 'beauty',
        img: Sale_Beauty03,
        alt: '뷰티이미지',
        discount: 35,
        title: ['아임프롬 피부 진정 허브 워터 토너', '& 수분 크림 듀오'],
        cost: '49,200 원',
        rating: '3.8',
        reviewCount: '(258)',
        discountPrice: '32,000',
      },
      {
        id: 'beauty-04',
        category: 'beauty',
        img: Sale_Beauty04,
        alt: '뷰티이미지',
        discount: 15,
        title: ['입생로랑 루쥬 볼립테 샤인 립스틱', '01호 누드 블랭킷'],
        cost: '54,000 원',
        rating: '4.9',
        reviewCount: '(5,918)',
        discountPrice: '46,000',
      },
      {
        id: 'beauty-05',
        category: 'beauty',
        img: Sale_Beauty05,
        alt: '뷰티이미지',
        discount: 15,
        title: ['라운드랩 1025 독도 클렌저', '150ml 대용량 1+1'],
        cost: '18,200 원',
        rating: '4.2',
        reviewCount: '(1,915)',
        discountPrice: '15,500',
      },
      {
        id: 'beauty-06',
        category: 'beauty',
        img: Sale_Beauty06,
        alt: '뷰티이미지',
        discount: 10,
        title: ['일리윤 세라마이드 아토 집중', '보습 로션 528ml, 2개입'],
        cost: '24,100 원',
        rating: '4.2',
        reviewCount: '(7,247)',
        discountPrice: '21,700',
      },
      {
        id: 'beauty-07',
        category: 'beauty',
        img: Sale_Beauty07,
        alt: '뷰티이미지',
        discount: 36,
        title: ['달바 비타 오일 크림', '영양 보습팩 50ml'],
        cost: '38,300 원',
        rating: '4.1',
        reviewCount: '(2,111)',
        discountPrice: '24,500',
      },
      {
        id: 'beauty-08',
        category: 'beauty',
        img: Sale_Beauty08,
        alt: '뷰티이미지',
        discount: 18,
        title: ['쿤달 꿀&마카다미아 네이처', '헤어 트리트먼트 500ml'],
        cost: '29,900 원',
        rating: '4.2',
        reviewCount: '(1,031)',
        discountPrice: '24,500',
      },
    ],
  },
  {
    id: 'food',
    label: '식품',
    moreText: '식품 전체보기',
    items: [
      {
        id: 'food-01',
        category: 'food',
        img: Sale_Food01,
        alt: '식품이미지',
        discount: 4,
        title: ['[싱귤생귤] 당도선별 12brix', '프리미엄 노지감귤 3kg'],
        cost: '47,000 원',
        rating: '4.7',
        reviewCount: '(309)',
        discountPrice: '23,280',
      },
      {
        id: 'food-02',
        category: 'food',
        img: Sale_Food02,
        alt: '식품이미지',
        discount: 45,
        title: ['[프리미엄] 지리산 산청 한단', '딸기 500g'],
        cost: '29,800 원',
        rating: '4.6',
        reviewCount: '(24,509)',
        discountPrice: '16,390',
      },
      {
        id: 'food-03',
        category: 'food',
        img: Sale_Food03,
        alt: '식품이미지',
        discount: 20,
        title: ['[피코크] 현우동 키츠네우동', '606g(2인분)'],
        cost: '9,900 원',
        rating: '4.8',
        reviewCount: '(1,289)',
        discountPrice: '7,984',
      },
      {
        id: 'food-04',
        category: 'food',
        img: Sale_Food04,
        alt: '식품이미지',
        discount: 8,
        title: ['[오뚜기] 알리오올리오', '파스타 221g'],
        cost: '14,900 원',
        rating: '4.5',
        reviewCount: '(316)',
        discountPrice: '13,660',
      },
      {
        id: 'food-05',
        category: 'food',
        img: Sale_Food05,
        alt: '식품이미지',
        discount: 6,
        title: ['독일식 정통 수제 브라트 부어스트', '170g x 3팩'],
        cost: '17,100 원',
        rating: '4.6',
        reviewCount: '(24,509)',
        discountPrice: '16,070',
      },
      {
        id: 'food-06',
        category: 'food',
        img: Sale_Food06,
        alt: '식품이미지',
        discount: 4,
        title: ['[풀무원] 얄피꽉찬 생 물만두', '250g x 2개'],
        cost: '16,770 원',
        rating: '4.8',
        reviewCount: '(22,237)',
        discountPrice: '15,940',
      },
      {
        id: 'food-07',
        category: 'food',
        img: Sale_Food07,
        alt: '식품이미지',
        discount: 20,
        title: ['[호주산] 청정우 냉장 앞다리', '샤브샤브 (400g)'],
        cost: '19,900 원',
        rating: '4.7',
        reviewCount: '(5,269)',
        discountPrice: '15,920',
      },
      {
        id: 'food-08',
        category: 'food',
        img: Sale_Food08,
        alt: '식품이미지',
        discount: 45,
        title: ['[으뜸한돈]국내산 한돈', '냉장 오겹살 500g (구이용)'],
        cost: '29,800 원',
        rating: '4.6',
        reviewCount: '(24,509)',
        discountPrice: '16,390',
      },
    ],
  },

  {
    id: 'kitchen',
    label: '주방',
    moreText: '주방 전체보기',
    items: [
      {
        id: 'kitchen-01',
        category: 'kitchen',
        img: Sale_Kitchen01,
        alt: '주방이미지',
        discount: 33,
        title: ['[쿡에버] 냄비 2종세트', '(찜기포함)'],
        cost: '59,000 원',
        rating: '4.7',
        reviewCount: '(4)',
        discountPrice: '39,000',
      },
      {
        id: 'kitchen-02',
        category: 'kitchen',
        img: Sale_Kitchen02,
        alt: '주방이미지',
        discount: 40,
        title: ['[글락스락] 글라스락', '센스 ~40% OFF'],
        cost: '10,900',
        rating: '4.7',
        reviewCount: '(201)',
        discountPrice: '6,540',
      },
      {
        id: 'kitchen-03',
        category: 'kitchen',
        img: Sale_Kitchen03,
        alt: '주방이미지',
        discount: 6,
        title: ['[4+1 패키지] 더 깨끗한 국산 고급 수저세트', '식기세척기 겸용'],
        cost: '60,000 원',
        rating: '4.8',
        reviewCount: '(49)',
        discountPrice: '56,170',
      },
      {
        id: 'kitchen-04',
        category: 'kitchen',
        img: Sale_Kitchen04,
        alt: '주방이미지',
        discount: 54,
        title: ['[테팔] 매직핸즈 엑스엘포스', '트라이미 4P세트'],
        cost: '87,000 원',
        rating: '4.5',
        reviewCount: '(28)',
        discountPrice: '39,900',
      },
      {
        id: 'kitchen-05',
        category: 'kitchen',
        img: Sale_Kitchen05,
        alt: '주방이미지',
        discount: 4,
        title: ['[테팔] 컴포트 주방칼', '식도 15cm'],
        cost: '21,900 원',
        rating: '4.7',
        reviewCount: '(829)',
        discountPrice: '20,850',
      },
      {
        id: 'kitchen-06',
        category: 'kitchen',
        img: Sale_Kitchen06,
        alt: '주방이미지',
        discount: 10,
        title: ['[코렐] 해리포터 에디션', '디너웨어 세트 5P 1세트'],
        cost: '80,710 원',
        rating: '5.0',
        reviewCount: '(3)',
        discountPrice: '72,010',
      },
      {
        id: 'kitchen-07',
        category: 'kitchen',
        img: Sale_Kitchen07,
        alt: '주방이미지',
        discount: 7,
        title: ['[ScrubDaddy] 스크럽 대디 스펀지', '수세미 4컬러'],
        cost: '27,900 원',
        rating: '4.8',
        reviewCount: '(154)',
        discountPrice: '25,670',
      },
      {
        id: 'kitchen-08',
        category: 'kitchen',
        img: Sale_Kitchen08,
        alt: '주방이미지',
        discount: 12,
        title: ['[릴팡] 산리오 가방스텐식판세트', '시나모롤'],
        cost: '23,500 원',
        rating: '4.4',
        reviewCount: '(2,509)',
        discountPrice: '20,450',
      },
    ],
  },


  {
    id: 'digital',
    label: '가전',
    moreText: '가전 전체보기',
    items: [
      {
        id: 'digital-01',
        category: 'digital',
        img: Sale_Digital01,
        alt: '가전이미지',
        discount: 19,
        title: ['[LG전자] LG 트롬', '드럼세탁기(21KG) F21VDSKR'],
        cost: '1,241,380 원',
        rating: '5.0',
        reviewCount: '(9)',
        discountPrice: '1,005,518',
      },
      {
        id: 'digital-02',
        category: 'digital',
        img: Sale_Digital02,
        alt: '가전이미지',
        discount: 5,
        title: ['[삼성전자] 냉동고 프리스탠딩 1도어', '서랍형 227L RZ22CG4000WW'],
        cost: '538,700',
        rating: '5.0',
        reviewCount: '(4)',
        discountPrice: '510,190',
      },
      {
        id: 'digital-03',
        category: 'digital',
        img: Sale_Digital03,
        alt: '가전이미지',
        discount: 5,
        title: ['[LG전자] 트롬', '건조겸용 드럼세탁기 9kg FY9WT'],
        cost: '628,500 원',
        rating: '3.0',
        reviewCount: '(1)',
        discountPrice: '590,800',
      },
      {
        id: 'digital-04',
        category: 'digital',
        img: Sale_Digital04,
        alt: '가전이미지',
        discount: 19,
        title: ['[LG전자] LG 스탠바이미 2 Max', '32인치(80cm) 32LX6BEGA'],
        cost: '1,627,020 원',
        rating: '5.0',
        reviewCount: '(1)',
        discountPrice: '1,317,887',
      },
      {
        id: 'digital-05',
        category: 'digital',
        img: Sale_Digital05,
        alt: '가전이미지',
        discount: 10,
        title: ['[쿠쿠] 6인용 트윈프레셔 마스터셰프', '화이트 CRP-LHTR0610FWM'],
        cost: '366,960 원',
        rating: '4.7',
        reviewCount: '(563)',
        discountPrice: '330,264',
      },
      {
        id: 'digital-06',
        category: 'digital',
        img: Sale_Digital06,
        alt: '가전이미지',
        discount: 10,
        title: ['[LG전자] 올레드 evo AI TV', '65인치 OLED65G6KNA 벽걸이형'],
        cost: '3,850,000 원',
        rating: '5.0',
        reviewCount: '(1)',
        discountPrice: '3,437,280',
      },
      {
        id: 'digital-07',
        category: 'digital',
        img: Sale_Digital07,
        alt: '가전이미지',
        discount: 4,
        title: ['[LG전자] 퓨리케어 AI 오브제컬렉션', '360˚ 공기청정기 AS336NSLC'],
        cost: '1,068,000 원',
        rating: '4.8',
        reviewCount: '(2)',
        discountPrice: '1,020,700',
      },
      {
        id: 'digital-08',
        category: 'digital',
        img: Sale_Digital08,
        alt: '가전이미지',
        discount: 6,
        title: ['[삼성] 2026 Neo QLED QNH80', '스탠드형 KQ75QNH80AFXKR'],
        cost: '2,800,000 원',
        rating: '4.2',
        reviewCount: '(5)',
        discountPrice: '2,632,000',
      },
    ],
  },

  {
    id: 'babyproduct',
    label: '유아용품',
    moreText: '유아용품 전체보기',
    items: [
      {
        id: 'baby-01',
        category: 'babyproduct',
        img: Sale_BabyProduct01,
        alt: '유아용품이미지',
        discount: 5,
        title: ['[하기스] 맥스드라이 팬티 3단계', '공용 중형 50매'],
        cost: '41,875 원',
        rating: '5.0',
        reviewCount: '(23)',
        discountPrice: '40,200',
      },
      {
        id: 'baby-02',
        category: 'babyproduct',
        img: Sale_BabyProduct02,
        alt: '유아용품이미지',
        discount: 12,
        title: ['[퍼기] 간편 조리 이유식', '멀티 실리콘 찜기 550ml 버터옐로우'],
        cost: '15,000',
        rating: '5.0',
        reviewCount: '(2)',
        discountPrice: '13,900',
      },
      {
        id: 'baby-03',
        category: 'babyproduct',
        img: Sale_BabyProduct03,
        alt: '유아용품이미지',
        discount: 11,
        title: ['[퍼기] 이유식 실리콘 조리도구', '토핑 스파츌라 토프브라운'],
        cost: '8,900 원',
        rating: '5.0',
        reviewCount: '(1)',
        discountPrice: '7,900',
      },
      {
        id: 'baby-04',
        category: 'babyproduct',
        img: Sale_BabyProduct04,
        alt: '유아용품이미지',
        discount: 10,
        title: ['[퍼기] 이유식 보관용기 이중밀폐', '아기 유아 실리콘 보관 드라이로즈'],
        cost: '9,900 원',
        rating: '4.0',
        reviewCount: '(3)',
        discountPrice: '8,900',
      },
      {
        id: 'baby-05',
        category: 'babyproduct',
        img: Sale_BabyProduct05,
        alt: '유아용품이미지',
        discount: 9,
        title: ['[퍼기] 토핑 이유식 냉장 냉동 멀티', '큐브 12구 인디핑크'],
        cost: '10,900 원',
        rating: '5.0',
        reviewCount: '(1)',
        discountPrice: '9,900',
      },
      {
        id: 'baby-06',
        category: 'babyproduct',
        img: Sale_BabyProduct06,
        alt: '유아용품이미지',
        discount: 8,
        title: ['[퍼기] 실리콘 이유식 조리도구', '스파츌라 소 토프브라운'],
        cost: '7,900 원',
        rating: '5.0',
        reviewCount: '(2)',
        discountPrice: '7,200',
      },
      {
        id: 'baby-07',
        category: 'babyproduct',
        img: Sale_BabyProduct07,
        alt: '유아용품이미지',
        discount: 7,
        title: ['[비앤비] 식품첨가물 젖병세정제', '거품타입_400ml 리필형'],
        cost: '9,706 원',
        rating: '4.9',
        reviewCount: '(28)',
        discountPrice: '8,936',
      },
      {
        id: 'baby-08',
        category: 'babyproduct',
        img: Sale_BabyProduct08,
        alt: '유아용품이미지',
        discount: 5,
        title: ['[리벤스] 라벤더 바이올렛 순수 물티슈', '캡형 100매 * 10팩'],
        cost: '10,000 원',
        rating: '4.2',
        reviewCount: '(5)',
        discountPrice: '9,500',
      },
    ],
  },
];

export function addSaleItem(tabs, categoryId, newItem) {
  return tabs.map((tab) =>
    tab.id === categoryId ? { ...tab, items: [...tab.items, newItem] } : tab
  );
}

export function updateSaleItem(tabs, itemId, patch) {
  return tabs.map((tab) => ({
    ...tab,
    items: tab.items.map((item) =>
      item.id === itemId ? { ...item, ...patch } : item
    ),
  }));
}

export function deleteSaleItem(tabs, itemId) {
  return tabs.map((tab) => ({
    ...tab,
    items: tab.items.filter((item) => item.id !== itemId),
  }));
}
