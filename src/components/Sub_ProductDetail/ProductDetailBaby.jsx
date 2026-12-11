import React, { useState, useRef } from 'react';
import '../styles/detail_family.css';

import img01 from '../../assets/images/product_detail_family01.jpg';
import img02 from '../../assets/images/product_detail_family02.jpg';
import img03 from '../../assets/images/product_detail_family03.jpg';
import img04 from '../../assets/images/product_detail_family04.jpg';
import img05 from '../../assets/images/product_detail_family05.jpg';
import detail from '../../assets/images/product_detail_family.svg';
import recommend_A from '../../assets/images/product_detail_family_A.jpg';
import recommend_B from '../../assets/images/product_detail_family_B.jpg';
import recommend_C from '../../assets/images/product_detail_family_C.jpg';

function ProductDetailBaby() {

  // 활성화된 탭 관리
  const [detailTab, setDetailTab] = useState(1);

  // 각 콘텐츠의 DOM 요소 기억
  const detailRef = useRef(null);
  const infoRef = useRef(null);
  const reviewRef = useRef(null);
  const inquiryRef = useRef(null);

  // 탭 클릭 시 스크롤 이동
  const moveToSection = (tab, ref) => {
    setDetailTab(tab);

    ref.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  // 상품 이미지 배열
  const productImages = [
    img01,
    img02,
    img03,
    img04,
    img05
  ];

  // 현재 선택된 이미지 번호
  const [selectedImg, setSelectedImg] = useState(0);

  // 후기 키워드 목록
  const reviewKeywords = [
    '흡수력',
    '피부 자극',
    '착용감',
    '사이즈',
    '밤 사용'
  ];

  // 선택된 키워드 저장
  const [selectedKeywords, setSelectedKeywords] = useState([]);

  // 키워드 선택 및 해제
  const toggleKeyword = (keyword) => {
    setSelectedKeywords(prev =>
      prev.includes(keyword)
        ? prev.filter(item => item !== keyword)
        : [...prev, keyword]
    );
  };


  //리뷰
  const review = [
    {
      rating: '5',
      title: '흡수력이 만족스러워요',
      text: '흡수력이 좋아서 장시간 외출에도 잘 쓸 수 있었어요! 저렴하고 양도 많아 재구매합니다~'
    },
    {
      rating: '5',
      title: '착용감과 피부 상태 후기',
      text: '아이 피부가 예민한 편이라 조금만 안 맞아도 바로 빨갛게 올라오는데, 이 제품은 잘 맞더라구요~ 피부 약한 아기 키우시는 분들께 추천합니다~'
    }
  ];

  //함께 구매하면 좋은 상품
  const recommend = [
    {
      id: 1,
      img: recommend_A,
      title: '노브랜드 팬티기저귀 남녀공용 점보 24P',
      price: 8380
    },
    {
      id: 2,
      img: recommend_B,
      title: '노브랜드 팬티기저귀 남녀공용 대형 36P',
      price: 8380
    },
    {
      id: 3,
      img: recommend_C,
      title: '베피스 쿨링핏 썸머 기저귀 남녀공용 점보 28P',
      price: 12950
    }
  ];


  return (
    <>
      <main>
        <div className="detail_wrap">

          {/* ========== 왼쪽 영역 ========== */}
          <div className="detail_L">

            {/* ========== 상품 이미지 영역 ========== */}
            <div className="img_wrap">

              {/* 메인 이미지 */}
              <div className="main_img">
                <img
                  src={productImages[selectedImg]}
                  alt={`노브랜드 아기 기저귀 ${selectedImg + 1}`}
                  className={selectedImg === 0 ? 'first_img' : ''}
                />
              </div>

              {/* 하단 썸네일 이미지 */}
              <div className="thumbnail_wrap">

                {productImages.map((item, index) => (
                  <button
                    type="button"
                    key={index}
                    className={`thumbnail_btn ${selectedImg === index ? 'active' : ''}`}
                    onClick={() => setSelectedImg(index)}
                    aria-label={`${index + 1}번 상품 이미지 보기`}
                    aria-pressed={selectedImg === index}
                  >
                    <img
                      src={item}
                      alt={`상품 이미지 ${index + 1}`}
                    />
                  </button>
                ))}

              </div>

            </div>


            {/* ========== 탭 메뉴 ========== */}
            <div className="detail_tab">

              <button
                type="button"
                className={`tab_btn ${detailTab === 1 ? 'active' : ''}`}
                onClick={() => moveToSection(1, detailRef)}
              >
                제품 상세
              </button>

              <button
                type="button"
                className={`tab_btn ${detailTab === 2 ? 'active' : ''}`}
                onClick={() => moveToSection(2, infoRef)}
              >
                필수 정보
              </button>

              <button
                type="button"
                className={`tab_btn ${detailTab === 3 ? 'active' : ''}`}
                onClick={() => moveToSection(3, reviewRef)}
              >
                상품 후기
              </button>

              <button
                type="button"
                className={`tab_btn ${detailTab === 4 ? 'active' : ''}`}
                onClick={() => moveToSection(4, inquiryRef)}
              >
                교환ㆍ반품
              </button>

            </div>


            {/* ========== 01. 제품 상세 ========== */}
            <div
              className="detail_content product_detail"
              ref={detailRef}
            >
              <img src={detail} alt="노브랜드 아기 기저귀 상세" />

              <button
                type="button"
                className="detail_btn"
                aria-label="상세 정보 닫기"
              >상세 정보 닫기
              </button>
            </div>


            {/* ========== 02. 필수 정보 ========== */}
            <div
              className="detail_content product_info"
              ref={infoRef}
            >
              <section>
                <div className="info_L">
                  <p>품명 및 모델명</p>
                  <p>제조사 / 수입자</p>
                  <p>제조국</p>
                  <p>A/S 책임</p>
                </div>

                <div className="info_R">
                  <p>노브랜드 팬티기저귀 남녀공용 특대형 28P</p>
                  <p>쌍용 C&B</p>
                  <p>한국</p>
                  <p>쿠팡 고객센터 통해 연결</p>
                </div>
              </section>

              <h2>제품 정보</h2>
              <p>&#9432; 제품 정보는 참고용으로, 실제 제품 정보와 차이가 있을 수 있습니다. 정확한 내용은 상품 상세정보 또는 상품 필수정보에서 확인해주세요.</p>

              <table className="product_spec">
                <colgroup>
                  <col style={{ width: '15%' }} />
                  <col style={{ width: '35%' }} />
                  <col style={{ width: '15%' }} />
                  <col style={{ width: '35%' }} />
                </colgroup>

                <tbody>
                  <tr>
                    <th scope="row">단계 / 성별</th>
                    <td>4단계 / 남녀공용</td>
                    <th scope="row">형태</th>
                    <td>팬티형</td>
                  </tr>

                  <tr>
                    <th scope="row">사용 체중</th>
                    <td>15kg ~ 20kg 미만</td>
                    <th scope="row">매수</th>
                    <td>28매</td>
                  </tr>
                </tbody>
              </table>
            </div>


            {/* ========== 03. 상품 후기 ========== */}
            <div
              className="detail_content product_review"
              ref={reviewRef}
            >
              <div className="review_title">
                <span>REVIEW</span>
                <p>구매 후기</p>
                <p><span>&#9733; </span>4.9 / 5.0</p>
                <p>리뷰 키워드 필터</p>
              </div>

              <ul className="review_keyword">

                {reviewKeywords.map(keyword => (
                  <li key={keyword}>
                    <button
                      type="button"
                      className={`review_btn ${selectedKeywords.includes(keyword) ? 'active' : ''}`}
                      aria-label={keyword}
                      aria-pressed={selectedKeywords.includes(keyword)}
                      onClick={() => toggleKeyword(keyword)}
                    >
                      {keyword}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="review_list">
              <div className="total_view"><button>후기 전체 보기</button></div>
            {review.map((item, index) => (
              <div className="review_item" key={index}>

                <div className="review_title_wrap">

                  <span className="review_star">
                    {'★'.repeat(item.rating)}
                    {'☆'.repeat(5 - item.rating)}
                  </span>

                  <h3>{item.title}</h3>
                </div>

                <p>{item.text}</p>

              </div>
            ))}
          </div>


            {/* ========== 04. 함께 구매하면 좋은 상품 ========== */}
            <div className="detail_content product_recommend">

              <h3>함께 구매하면 좋은 상품</h3>

              <div className="recommand_list">

                {recommend.map(item => (
                  <div className="recommend_item" key={item.id}>

                    <img src={item.img} alt={item.title} />

                    <h4>{item.title}</h4>

                    <p>
                      <strong>{item.price.toLocaleString()}</strong>원
                    </p>

                  </div>
                ))}

              </div>

            </div>


            {/* ========== 05. 교환 반품 ========== */}
            <div
              className="detail_content product_inquiry"
              ref={inquiryRef}
            >
              <h3>교환 반품</h3>
            </div>

          </div>


          {/* ========== 오른쪽 영역 ========== */}
          <div className="detail_R">
            <p>노브랜드</p>
            <h2>아기 기저귀 4단계 특대형 28매</h2>
          </div>

        </div>
      </main>
    </>
  );
}

export default ProductDetailBaby;