import React, { useState, useRef, useEffect } from 'react';
import '../styles/detail_family.css';
import { useParams } from 'react-router';
import apiClient from '../../apiClient';

import detail from '../../assets/images/product_detail_family.svg';
import rocket from '../../assets/images/rocket.svg';
import recommend_A from '../../assets/images/product_detail_family_A.jpg';
import recommend_B from '../../assets/images/product_detail_family_B.jpg';
import recommend_C from '../../assets/images/product_detail_family_C.jpg';
import discount from '../../assets/images/discount.svg';
import location from '../../assets/images/location.svg';
import QuantityControl from '../Common/QuantityControl';

function ProductDetailBaby() {

  // 활성화된 탭 관리
const [detailTab, setDetailTab] = useState(1);

// 상세 정보 열기 / 닫기 상태 관리
const [isDetailOpen, setIsDetailOpen] = useState(false);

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

  // 스크롤 위치에 따라 활성화된 탭 변경
  useEffect(() => {

    const handleScroll = () => {

      const sections = [
        { tab: 1, ref: detailRef },
        { tab: 2, ref: infoRef },
        { tab: 3, ref: reviewRef },
        { tab: 4, ref: inquiryRef }
      ];

      let currentTab = 1;

      sections.forEach(section => {

        if (section.ref.current) {

          const top = section.ref.current
            .getBoundingClientRect().top;

          if (top <= 100) {
            currentTab = section.tab;
          }

        }

      });

      setDetailTab(currentTab);

    };

    // DB에서 받아온 이미지 목록


    // 스크롤 이벤트 등록
    window.addEventListener('scroll', handleScroll);

    // 최초 실행
    handleScroll();

    // 컴포넌트가 사라질 때 이벤트 제거
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, []);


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

  // 옵션 목록
  const option = [
    '3단계',
    '4단계',
    '5단계'
  ];

  // 현재 선택된 옵션
  const [selectedOption, setSelectedOption] = useState('4단계');

  // 옵션 변경
  const toggleOption = (item) => {
    setSelectedOption(item);
  };

    // URL에서 상품 ID 가져오기
  const { id } = useParams();

  // 상품 상세 정보 저장
  const [product, setProduct] = useState(null);

  // 상품 상세 정보 조회
  useEffect(() => {
    if (!id) return;

    apiClient.get(`/api/product/detail/${id}`)

      .then(res => {
        setProduct(res.data);
      })

      .catch(err => {
        console.error('상품 상세 조회 실패:', err);
      });

  }, [id]);


  // DB에서 받아온 이미지 목록
  const images = product?.images ?? [];

  // 상세 설명 이미지 추출
  const detailImages = images.filter(
    item => item.image_type === 'DETAIL'
  );

  // 대표 이미지 및 추가 이미지 추출
  const galleryImages = images.filter(
    item => item.image_type === 'MAIN'
        || item.image_type === 'SUB'
  );

  // 목록 썸네일 이미지 추출
  const thumbImages = images.filter(
    item => item.image_type === 'THUMB'
  );

  // 갤러리 이미지가 없으면 목록 썸네일 사용
  const productImages = (
    galleryImages.length > 0
      ? galleryImages
      : thumbImages
  ).map(item => `${process.env.PUBLIC_URL || ''}${item.img_path}`);

  // 상품이 변경되면 첫 번째 이미지 선택
  useEffect(() => {
    setSelectedImg(0);
  }, [id]);


  // 상품 정보 로딩 처리
  if (id && !product) {
    return <p>상품 정보를 불러오는 중입니다...</p>;
  }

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
                {productImages.length > 0 ? (
                  <img
                    src={productImages[selectedImg] ?? productImages[0]}
                    alt={`${product?.name ?? '상품'} 이미지`}
                    className={selectedImg === 0 ? 'first_img' : ''}
                  />
                ) : (
                  <p>등록된 상품 이미지가 없습니다.</p>
                )}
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
              {/* 상세 이미지 영역 */}
              <div
                id="product-detail-image"
                className={`detail_img_wrap ${isDetailOpen ? 'open' : ''}`}
              >
                {/* 상품 상세 설명 이미지 */}
                {detailImages.length > 0 ? (
                  detailImages.map(item => (
                    <img
                      key={item.img_id}
                      src={`${process.env.PUBLIC_URL || ''}${item.img_path}`}
                      alt="상품 상세 설명"
                    />
                  ))
                ) : (
                  <p>상품 상세 정보 준비 중입니다.</p>
                )}
              </div>

              {/* 상세 정보 열기 / 닫기 버튼 */}
              <button
                type="button"
                className="detail_btn"
                aria-expanded={isDetailOpen}
                aria-controls="product-detail-image"
                onClick={() => {
                  setIsDetailOpen(!isDetailOpen);

                  // 상세 정보를 닫을 때 상단으로 이동
                  if (isDetailOpen) {
                    detailRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }}
              >
                {isDetailOpen ? '상세 정보 닫기' : '상세 정보 열기'}

                <i
                  className={`fa-solid ${
                    isDetailOpen ? 'fa-chevron-up' : 'fa-chevron-down'
                  }`}
                  aria-hidden="true"
                />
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

              <div className="recommend_list">

                {recommend.map(item => (
                  <div className="recommend_item" key={item.id}>

                    {/* 상품 이미지 영역 */}
                    <div className="recommend_img">

                      <img
                        className="product_photo"
                        src={item.img}
                        alt={item.title}
                      />

                      <img
                        className="rocket_badge"
                        src={rocket}
                        alt="로켓배송"
                      />

                    </div>

                    {/* 상품 정보 영역 */}
                    <div className="recommend_info">

                      <h4>{item.title}</h4>

                      <p className="recommend_price">
                        <strong>{item.price.toLocaleString()}</strong> 원
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>


            {/* ========== 05. 교환 반품 ========== */}
            <div
              className="detail_content product_inquiry"
              ref={inquiryRef}
            >
              <h3>교환 및 반품 안내</h3>

              <table className="return_table">

                <colgroup>
                  <col style={{ width: '24%' }} />
                  <col style={{ width: '76%' }} />
                </colgroup>

                <tbody>

                  {/* 교환 및 반품 신청기간 */}
                  <tr>
                    <th scope="row">교환/반품 신청기간</th>

                    <td>
                      <p>
                        교환/반품 신청은 배송완료 후 7일 이내에 가능합니다.
                      </p>
                      <p>
                        상품이 표기/광고내용과 다르거나 계약내용과 다른 경우
                        상품을 받으신 날부터 3개월 이내,
                      </p>
                      <p>
                        또는 사실을 알게 된 날(알 수 있었던 날)부터
                        30일 이내에 신청 가능합니다.
                      </p>
                    </td>
                  </tr>


                  {/* 교환 및 반품 배송비 */}
                  <tr>
                    <th scope="row">교환/반품 회수(배송)비용</th>

                    <td>
                      <p>
                        상품의 불량/하자 또는 표시광고 및 계약 내용과 다른 경우
                        해당 상품의 회수(배송)비용은 무료이나,
                        고객님의 단순변심 및 사이즈/색상 불만에 관련된
                        교환/반품의 경우 택배비는 고객님 부담입니다.
                      </p>

                      <p>
                        ※ 구매 시 선택한 옵션과 수량 또는 프로모션 적용 여부에 따라
                        반품/교환 배송비가 변경될 수 있습니다.
                        자세한 반품/교환 배송비는 마이페이지에서
                        반품/교환 시 확인 가능합니다.
                      </p>

                      <div className="return_price">
                        <p>
                          반품 배송비: 3,000원
                          (최초 배송비가 무료인 경우, 6,000원 부과)
                        </p>
                        <p>교환 배송비: 6,000원</p>
                      </div>

                      <p>
                        제주/도서산간 지역은 추가 운임이 발생할 수 있습니다.
                      </p>

                      <p>
                        단, 반품/교환 비용은 상품 및 반품/교환 사유에 따라
                        변경될 수 있으므로 반품/교환 신청 화면에서
                        확인 부탁드립니다.
                      </p>
                    </td>
                  </tr>


                  {/* 교환 및 반품 불가 안내 */}
                  <tr>
                    <th scope="row">교환/반품 불가 안내</th>

                    <td>
                      <strong>
                        전자상거래 등에서 소비자보호에 관한 법률에 따라
                        다음의 경우 청약철회 등을 할 수 없습니다.
                      </strong>

                      <ul className="return_notice">
                        <li>
                          고객님이 상품 포장을 개봉하여 사용 또는 설치 완료되어
                          상품의 가치가 현저히 감소한 경우
                          <p>(단, 내용 확인을 위한 포장 개봉의 경우는 예외)</p>
                        </li>

                        <li>
                          고객님의 단순변심으로 인한 교환/반품 신청이
                          상품 수령한 날로부터 7일이 경과한 경우
                        </li>

                        <li>
                          신선식품(냉장/냉동 포함)을 단순변심/주문착오로
                          교환/반품 신청하는 경우
                        </li>

                        <li>
                          고객님의 사용 또는 일부 소비에 의해
                          상품의 가치가 현저히 감소한 경우
                        </li>

                        <li>
                          시간이 지나 다시 판매하기 곤란할 정도로
                          재화 등의 가치가 현저히 감소한 경우
                        </li>

                        <li>
                          복제가 가능한 재화 등의 포장을 훼손한 경우
                          (DVD, CD, 도서 등 복제 가능한 상품)
                        </li>

                        <li>
                          고객님의 요청에 따라 개별적으로 주문제작되는 상품으로
                          재판매가 불가능한 경우
                          (이니셜 표시상품, 사이즈 맞춤상품 등)
                        </li>

                        <li>
                          기타, 상품의 교환, 환불 및 상품 결함 등의 보상은
                          소비자분쟁해결기준(공정거래위원회 고시)에 의함
                        </li>
                      </ul>
                    </td>
                  </tr>

                </tbody>
              </table>


              {/* 하단 참고사항 */}
              <div className="return_caption">
                <p>
                  ※ 자세한 내용은 <strong>고객센터</strong>로 문의 부탁드립니다.
                  (A/S 문의는 제조사로 먼저 문의 시 빠르게 처리 가능합니다.)
                </p>

                <p>
                  ※ 전자상거래 등에서의 소비자 보호에 관한 법률에 의한
                  반품규정이 판매자가 상품상세 페이지 등에서 개별적으로
                  고지 또는 지정한 반품조건보다 우선합니다.
                </p>
              </div>

            </div>

          </div>


          {/* ========== 오른쪽 영역 ========== */}
          <div className="detail_R">

            
          <section className="R_top">

            <div className="R_icon">

              {/* 로켓배송 여부 */}
              {Number(product?.rocket_delivery ?? 1) === 1 && (
                <img src={rocket} alt="로켓 배송" />
              )}

              {/* 할인 상품에만 할인 특가 표시 */}
              {Number(product?.discount_rate ?? 28) > 0 && (
                <div className="discount">
                  <img src={discount} alt="할인 특가" />
                  <p>할인 특가</p>
                </div>
              )}

            </div>

            {/* 브랜드 */}
            <p>{product?.brand ?? '노브랜드'}</p>

            {/* 상품명 */}
            <h2>{product?.name ?? '아기 기저귀 4단계 특대형 28매'}</h2>

            {/* 리뷰 정보 - 추후 DB 연동 */}
            <p>리뷰 정보 준비 중</p>

          </section>



            <section className="R_bottom">
              <div className="price_wrap">

                {/* 할인율 */}
                {Number(product?.discount_rate ?? 28) > 0 && (
                  <p className="discount_rate">
                    {Number(product?.discount_rate ?? 28)}% 할인
                  </p>
                )}

                {/* 정상가 */}
                {(product ? product.original_price != null : true) && (
                  <del className="original_price">
                    {Number(product?.original_price ?? 16000).toLocaleString()} 원
                  </del>
                )}

                {/* 실제 판매가 */}
                <p className="final_price">
                  <strong>
                    {Number(product?.price ?? 11640).toLocaleString()}
                  </strong> 원
                </p>

              </div>


              {/* 배송 안내 */}
              <div className="delivery_info">

                <img
                  src={location}
                  alt=""
                  className="location_icon"
                />

                <div className="delivery_text">
                  <p>서울시 관악구</p>
                  <p>오늘 23시 59분 전에 주문하면 내일 도착해요!</p>
                </div>

              </div>


              {/* 상품 필수정보 */}
              <h3 className="R_info_title">상품 필수정보</h3>

              <div className="R_info">

                <div className="R_info_L">
                  <p>권장 체중</p>
                  <p>소재ㆍ성분</p>
                  <p>제조ㆍ안전</p>
                </div>

                <div className="R_info_R">
                  <p>15~20kg 미만</p>
                  <p>상세정보 확인</p>
                  <p>표시사항 확인</p>
                </div>

              </div>


              {/* 옵션 선택 */}
              <div className="option_wrap">
                <h3>옵션 선택</h3>

                <ul className="option_list">
                  {option.map(item => (
                    <li key={item}>
                      <button
                        type="button"
                        className={`option_btn ${selectedOption === item ? 'active' : ''}`}
                        onClick={() => toggleOption(item)}
                        aria-pressed={selectedOption === item}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="quantity_wrap">
                <span><p>수량</p><QuantityControl /></span><p>11,640원</p>
              </div>

              <div className="R_btn_wrap">
                <button type="button" className="R_cart_btn">장바구니</button>
                <button type="button" className="R_buy_btn">바로 구매</button>
              </div>

              </section>


          </div>

        </div>
      </main>
    </>
  );
}

export default ProductDetailBaby;