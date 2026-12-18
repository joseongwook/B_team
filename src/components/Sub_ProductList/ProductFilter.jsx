import React, { useState } from 'react';

const FILTER_OPTIONS = {
  family: {
    default: [
      { label: '가격', type: 'price' },
      { label: '브랜드', options: ['하기스', '팸퍼스', '노브랜드', '보솜이'] },
      { label: '배송유형', options: ['로켓배송', '무료배송'] },
    ],
    byTab: {
      1: [
        { label: '카테고리', options: ['기저귀/물티슈', '스킨케어', '수유/이유식', '완구'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['하기스', '팸퍼스', '노브랜드', '보솜이'] },
        { label: '배송유형', options: ['로켓배송', '무료배송'] },
      ],
      2: [
        { label: '단계/크기', options: ['1단계', '2단계', '3단계', '4단계', '5단계', '6단계'] },
        { label: '형태', options: ['밴드형', '팬티형'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['하기스', '팸퍼스', '노브랜드', '보솜이', '나비잠'] },
        { label: '성별', options: ['남아공용', '여아공용', '남아용', '여아용'] },
        { label: '계절', options: ['사계절', '여름용', '겨울용'] },
        { label: '색상', options: ['화이트', '베이지', '블루', '핑크'] },
      ],
      3: [
        { label: '제형/타입', options: ['로션', '크림', '워시', '오일', '물티슈'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['아토팜', '궁중비책', '일리윤', '베비언스'] },
        { label: '피부타입', options: ['건성', '민감성', '모든피부'] },
        { label: '무향/저자극', options: ['무향', '저자극 테스트 완료'] },
      ],
      4: [
        { label: '월령/단계', options: ['신생아~6개월', '6개월~12개월', '12개월 이상'] },
        { label: '용량/수량', options: ['소용량', '대용량/묶음'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['더블하트', '유피스', '에디슨', '베베숲'] },
        { label: '보관방법', options: ['실온보관', '냉장보관', '냉동보관'] },
      ],
      5: [
        { label: '사용연령/하중', options: ['신생아~15kg', '15kg~25kg', '25kg 이상'] },
        { label: '타입', options: ['디럭스', '절충형', '휴대용', '회전형 카시트'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['리안', '순성', '싸이벡스', '조이'] },
        { label: '색상', options: ['블랙', '그레이', '베이지', '네이비'] },
      ],
      6: [
        { label: '두께/사이즈', options: ['4cm 놀이매트', '폴더매트', '거실형'] },
        { label: '소재', options: ['TPU', 'PU', '원목'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['알집매트', '파크론', '쁘띠메종'] },
        { label: '색상', options: ['크림', '그레이', '우드'] },
      ],
      7: [
        { label: '사이즈', options: ['60', '70', '80', '90'] },
        { label: '핏', options: ['기본핏', '루즈핏'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['압소바', '모이몰른', '밍크뮤'] },
        { label: '성별', options: ['남아공용', '여아공용', '남아용', '여아용'] },
        { label: '계절', options: ['봄/가을', '여름', '겨울'] },
      ],
      8: [
        { label: '사이즈', options: ['100', '110', '120', '130', '140', '150'] },
        { label: '핏', options: ['기본핏', '루즈핏'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['블루독', '빈폴키즈', '탑텐키즈'] },
        { label: '성별', options: ['남아공용', '여아공용', '남아용', '여아용'] },
        { label: '계절', options: ['봄/가을', '여름', '겨울'] },
      ],
      9: [
        { label: '사이즈/발길이', options: ['130mm', '140mm', '150mm', '160mm', '170mm 이상'] },
        { label: '종류', options: ['운동화/스니커즈', '샌들/슬리퍼', '가방/백팩'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['나이키키즈', '뉴발란스키즈', '크록스'] },
        { label: '성별', options: ['남아공용', '여아공용', '남아용', '여아용'] },
        { label: '색상', options: ['블랙', '화이트', '핑크', '블루'] },
      ],
      10: [
        { label: '사이즈/연령', options: ['유아용', '아동용', 'FREE'] },
        { label: '종류', options: ['모자', '장갑', '양말/덧신', '기타잡화'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['모이몰른', '블루독', '밍크뮤'] },
        { label: '성별', options: ['남아공용', '여아공용', '남아용', '여아용'] },
        { label: '계절', options: ['봄/가을', '여름', '겨울'] },
      ],
      11: [
        { label: '조각수/연령', options: ['100pcs 이하', '100~300pcs', '300pcs 이상'] },
        { label: '종류', options: ['블록완구', '작동완구', '기차/트랙'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['레고', '옥스포드', '맥포머스'] },
        { label: '재질', options: ['ABS플라스틱', '원목', '자석'] },
      ],
      12: [
        { label: '사용연령/하중', options: ['12개월 이상', '24개월 이상', '36개월 이상'] },
        { label: '종류', options: ['붕붕카/킥보드', '전동차', '스포츠/물놀이'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['마이크로킥보드', '세발자전거', '비치용품'] },
        { label: '실내외', options: ['실내용', '실외용', '겸용'] },
      ],
      13: [
        { label: '학습영역/연령', options: ['한글/영어', '수학/사고력', '과학/코딩'] },
        { label: '종류', options: ['교구/퍼즐', '사운드북/펜', '보드게임'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['세이펜', '아카데미과학', '웅진'] },
      ],
      14: [
        { label: '사용연령', options: ['0~6개월', '6~12개월', '12~24개월'] },
        { label: '기능/타입', options: ['딸랑이/치발기', '국민문짝/활동판', '사운드/빛'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['피셔프라이스', '브이텍', '라메도시'] },
        { label: '재질', options: ['실리콘', 'ABS플라스틱', '패브릭'] },
      ],
      15: [
        { label: '사용연령', options: ['24개월 이상', '36개월 이상', '5세 이상'] },
        { label: '캐릭터/테마', options: ['공룡/동물', '주방/병원놀이', '인형/피규어'] },
        { label: '가격', type: 'price' },
        { label: '브랜드', options: ['실바니안', '콩순이', '시크릿쥬쥬'] },
        { label: '종류', options: ['역할놀이세트', '인형', '피규어'] },
      ],
    },
  },
  fashion: {
    default: [
      { label: '사이즈', options: ['S', 'M', 'L', 'XL', 'FREE'] },
      { label: '가격', type: 'price' },
      { label: '브랜드', options: ['스파오', '무신사스탠다드', '지오다노'] },
      { label: '성별', options: ['남성', '여성', '공용'] },
      { label: '색상', options: ['블랙', '화이트', '네이비', '베이지', '그레이'] },
    ],
    byTab: {},
  },
  food: {
    default: [
      { label: '보관방법', options: ['상온', '냉장', '냉동'] },
      { label: '용량/중량', options: ['500g 이하', '500g~1kg', '1kg 이상'] },
      { label: '가격', type: 'price' },
      { label: '브랜드', options: ['곰곰', 'CJ제일제당', '오뚜기', '동원'] },
      { label: '배송유형', options: ['로켓프레시', '로켓배송'] },
    ],
    byTab: {},
  },
  living: {
    default: [
      { label: '규격/사이즈', options: ['소형', '중형', '대형'] },
      { label: '소재', options: ['스테인리스', '플라스틱', '패브릭', '원목'] },
      { label: '가격', type: 'price' },
      { label: '브랜드', options: ['코멕스', '락앤락', '생활공작소'] },
      { label: '색상', options: ['화이트', '그레이', '투명', '베이지'] },
    ],
    byTab: {},
  },
};

const MIN_LIMIT = 0;
const MAX_LIMIT = 100000;
const STEP = 1000;

function ProductFilter({
  category = 'family',
  categoryTab,
  selectedFilters = [],
  onToggleFilter,
}) {
  const categoryConfig = FILTER_OPTIONS[category] || FILTER_OPTIONS.family;
  const filterItems =
    (categoryTab && categoryConfig.byTab?.[categoryTab]) ||
    categoryConfig.default;

  // 기본으로 '가격' 항목이 열린 상태로 시작
  const [openFilterName, setOpenFilterName] = useState('');

  // 숫자 상태로 관리 (슬라이더와 입력칸 양방향 동기화)
  const [minVal, setMinVal] = useState(0);
  const [maxVal, setMaxVal] = useState(100000);

  const handleToggleGroup = (filterName) => {
    setOpenFilterName((prev) => (prev === filterName ? '' : filterName));
  };

  const formatNumber = (num) => Number(num).toLocaleString('ko-KR');

  const parseNumber = (str) => {
    const cleaned = String(str).replace(/[^0-9]/g, '');
    return cleaned === '' ? 0 : Number(cleaned);
  };

  // 왼쪽 슬라이더 이동 (최대값보다 최소 1,000원 이상 작게 유지)
  const handleMinRangeChange = (e) => {
    const nextMin = Math.min(Number(e.target.value), maxVal - STEP);
    setMinVal(Math.max(MIN_LIMIT, nextMin));
  };

  // 오른쪽 슬라이더 이동 (최소값보다 최소 1,000원 이상 크게 유지)
  const handleMaxRangeChange = (e) => {
    const nextMax = Math.max(Number(e.target.value), minVal + STEP);
    setMaxVal(Math.min(MAX_LIMIT, nextMax));
  };

  // 최소 금액 입력칸 변경
  const handleMinInputChange = (e) => {
    const parsed = parseNumber(e.target.value);
    const clamped = Math.min(Math.max(parsed, MIN_LIMIT), maxVal);
    setMinVal(clamped);
  };

  // 최대 금액 입력칸 변경
  const handleMaxInputChange = (e) => {
    const parsed = parseNumber(e.target.value);
    const clamped = Math.min(Math.max(parsed, minVal), MAX_LIMIT);
    setMaxVal(clamped);
  };

  const handlePriceApply = (e) => {
    e.preventDefault();
    if (!onToggleFilter) return;
    onToggleFilter({
      id: 'price-range',
      label: `${formatNumber(minVal)} ~ ${formatNumber(maxVal)}원`,

      group: '가격',
      min: minVal,
      max: maxVal,
    });
  };

  // 활성 파란 구간 비율 계산 (%)
  const minPercent = ((minVal - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100;
  const maxPercent = ((maxVal - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100;

  return (
    <div className="bottom_L">
      <div className="filter product_filter">
        <p className="filter_main_title">필터</p>
        <div className="filter_box">
          <dl>
            <dt className="blind">필터</dt>
            {filterItems.map((group) => {
              const isOpen = openFilterName === group.label;

              return (
                <div
                  key={group.label}
                  className={`filter_group ${isOpen ? 'is-open' : ''}`}
                >
                  <dd
                    className={`filter_heading ${isOpen ? 'active' : ''}`}
                    onClick={() => handleToggleGroup(group.label)}
                  >
                    <span className="heading_text">{group.label}</span>
                    <span className="toggle_icon">{isOpen ? '−' : '+'}</span>
                  </dd>

                  {isOpen && (
                    <div className="filter_detail">
                      {group.type === 'price' ? (
                        <form
                          className="price_filter_form"
                          onSubmit={handlePriceApply}
                        >
                          <p className="price_label">금액대</p>

                          <div className="price_inputs">
                            <input
                              type="text"
                              className="price_input"
                              value={formatNumber(minVal)}
                              onChange={handleMinInputChange}
                              aria-label="최소 금액"
                            />
                            <span className="tilde">~</span>
                            <input
                              type="text"
                              className="price_input"
                              value={formatNumber(maxVal)}
                              onChange={handleMaxInputChange}
                              aria-label="최대 금액"
                            />
                          </div>

                          <div className="range_slider_wrap">
                            <div className="slider_track">
                              <div
                                className="slider_range_active"
                                style={{
                                  left: `${minPercent}%`,
                                  width: `${Math.max(0, maxPercent - minPercent)}%`,
                                }}
                              />
                            </div>

                            <input
                              type="range"
                              className="range_input range_min"
                              min={MIN_LIMIT}
                              max={MAX_LIMIT}
                              step={STEP}
                              value={minVal}
                              onChange={handleMinRangeChange}
                              aria-label="최소 금액 슬라이더"
                            />
                            <input
                              type="range"
                              className="range_input range_max"
                              min={MIN_LIMIT}
                              max={MAX_LIMIT}
                              step={STEP}
                              value={maxVal}
                              onChange={handleMaxRangeChange}
                              aria-label="최대 금액 슬라이더"
                            />
                          </div>

                          <button type="submit" className="price_apply_btn">
                            적용
                          </button>
                        </form>
                      ) : (
                        <ul className="filter_option_list">
                          {(group.options || []).map((option) => {
                            const itemId = `${group.label}-${option}`;
                            const isChecked = selectedFilters.some(
                              (item) => item.id === itemId
                            );

                            return (
                              <li key={itemId} className="filter_option_item">
                                <label>
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() =>
                                      onToggleFilter &&
                                      onToggleFilter({
                                        id: itemId,
                                        label: option,

                                        group: group.label,
                                      })
                                    }
                                  />
                                  <span>{option}</span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </div>
  );
}

export default ProductFilter;
