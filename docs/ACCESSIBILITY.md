# 프런트엔드 웹 접근성 점검

[2026-12-24 메인·주문 완료 화면 브라우저 검사 결과와 재검사 체크리스트](./accessibility-responsive-2026-12-24.md)

관리자와 고객 화면의 JSX, HTML, 스타일을 [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) A·AA 기준에 맞춰 소스 수준에서 검토했다. 아래 우선순위는 작업 순서를 제안한 것이다. 브라우저와 보조기기를 이용한 적합성 심사는 진행하지 않았다.

## 먼저 수정할 문제

| 화면과 위치 | 사용자가 겪는 문제 | 수정 방법과 완료 조건 | 관련 기준 |
|---|---|---|---|
| [상품 필터](../src/components/Sub_ProductList/ProductFilter.jsx#L64) 64, 99~104행 | 가격과 일반 필터를 여는 요소가 클릭만 받는 `dd`다. 키보드로 펼칠 수 없고 펼침 상태도 전달되지 않는다. | 제목 안에 실제 버튼을 두고 `aria-expanded`를 열림 상태와 연결한다. Tab으로 접근하고 Enter와 Space로 여닫을 수 있어야 한다. | [2.1.1 키보드](https://www.w3.org/TR/WCAG22/#keyboard), [4.1.2 이름·역할·값](https://www.w3.org/TR/WCAG22/#name-role-value) |
| [상품 상세](../src/components/Sub_ProductDetail/ProductDetail.jsx#L312) 312행 | 추천 상품이 클릭 가능한 `div`라 키보드로 상세 화면에 들어갈 수 없다. | 상품명과 이미지를 같은 `Link`로 묶는다. Tab으로 상품에 접근하고 Enter로 해당 상세 화면이 열려야 한다. | [2.1.1](https://www.w3.org/TR/WCAG22/#keyboard) |
| [마이페이지](../src/components/Sub_MyPage/MyPage.jsx#L154) 154, 191, 196, 254행 | 주문·자주 구매·추천 상품의 이동 기능을 마우스로만 사용할 수 있다. | 유효한 상품 번호가 있는 항목에 링크를 쓴다. 수량과 담기 버튼은 링크 밖에 둔다. 판매 종료 항목에는 동작하지 않는 링크를 만들지 않는다. | [2.1.1](https://www.w3.org/TR/WCAG22/#keyboard), [4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value) |
| [어드민 상품 목록](../src/components/Admin_Product/Admin_Product_List.jsx#L387) 387, 401행 | 전체 선택과 행별 체크박스에 연결된 이름이 없어 화면 낭독기로 삭제 대상을 구분하기 어렵다. | 전체 선택에는 ‘현재 페이지 상품 전체 선택’, 각 행에는 상품명과 상품 번호를 포함한 이름을 제공한다. 선택 상태와 대상이 함께 읽혀야 한다. | [4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value) |
| [결제 수단](../src/components/Sub_OrderPayment/OrderPayment.jsx#L272) 272, 277행과 다른 결제 수단의 선택 상자 | 카드와 할부 기간의 선택 상자에 이름이 없다. HTML의 `name`은 전송용 키이므로 사용자에게 항목의 목적을 설명하지 못한다. | 고유한 `id`와 `label htmlFor`를 짝지어 표시한다. 나머지 수단도 바꿔 가며 필드 이름과 선택값이 따로 읽히는지 확인한다. | [1.3.1 정보와 관계](https://www.w3.org/TR/WCAG22/#info-and-relationships), [4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value) |
| [배송지 추가 창](../src/components/Sub_OrderPayment/OrderPayment.jsx#L167) 167행 | 일반 `div`로 열려 대화상자 역할과 제목을 전달하지 않는다. 창을 열고 닫을 때 초점을 옮기거나 배경으로 나가지 않게 하는 처리도 없다. | 이름이 있는 `dialog`를 `showModal()`로 열거나 동등한 동작을 구현한다. 열면 창 안에 초점이 오고, Tab과 Shift+Tab은 창 안에서 순환하며, Escape로 닫으면 추가 버튼으로 돌아와야 한다. | [2.4.3 초점 순서](https://www.w3.org/TR/WCAG22/#focus-order), [4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value) |

## 실제 화면에서 확인할 위험

| 위치 | 확인 절차와 판단 기준 |
|---|---|
| [공통 초기화 스타일](../src/assets/styles/reset.scss#L19) | 기본 윤곽선을 제거한다. 화면마다 대체 스타일이 달라 Tab으로 검색, 로그인, 관리자 입력란을 순회한다. 초점 표시가 사라지는 곳에는 공통 `:focus-visible` 규칙을 제공한다. [2.4.7 초점 표시](https://www.w3.org/TR/WCAG22/#focus-visible) |
| [메인 재구매 슬라이드](../src/components/Main/Contents01.jsx#L60) | 3초 간격으로 자동 전환하며 별도 정지 버튼이 없다. 실제로 5초를 넘겨 계속 움직인다면 키보드로 조작할 수 있는 일시정지·재생 기능을 제공한다. [2.2.2 일시정지·중지·숨김](https://www.w3.org/TR/WCAG22/#pause-stop-hide) |
| [공통 선택 상자](../src/components/Common/ComboBox.jsx#L53) | 고정된 `aria-label`이 선택 후 보이는 이름을 가릴 수 있다. 다른 항목을 선택한 뒤 접근성 트리에서 필드 이름과 현재 선택값을 확인한다. [2.5.3 이름에 보이는 레이블 포함](https://www.w3.org/TR/WCAG22/#label-in-name) |
| [장바구니](../src/components/Sub_Cart/Cart.jsx#L227) | 상품 여러 개를 담고 화면 낭독기의 버튼 목록으로 이동한다. ‘상품 삭제’가 반복되므로 상품명과 옵션을 포함한 이름을 권장한다. 삭제 후 초점이 다음 행 또는 빈 목록 안내로 이어지는지도 확인한다. |
| [결제 입력란](../src/components/Sub_OrderPayment/OrderPayment.jsx#L364) 364, 386행 | 전화번호와 입금자명은 입력을 시작하면 예시 문구가 사라진다. 항상 보이는 레이블을 추가하고 화면을 확대해도 읽을 수 있는지 확인한다. [3.3.2 레이블 또는 지시문](https://www.w3.org/TR/WCAG22/#labels-or-instructions) |

## 이번 정리에서 반영한 사항

- [HTML](../public/index.html)의 기본 언어를 한국어로 지정하고 기본 문서 제목과 자바스크립트 안내를 한국어로 변경했다. 화면별 제목은 별도로 확인해야 한다.
- [재구매 상품](../src/components/Main/Contents01.jsx)에서 링크 안에 있던 장바구니 버튼을 분리했다.
- [공통 배너](../src/components/Main/PromotionBanner.jsx)에서 이동 문구와 중복되는 장식 이미지의 대체 문구를 비웠다. 이미지 자체에 별도 행사 조건이 있다면 해당 정보는 본문에도 제공해야 한다.

## 재검사 기록 방법

1. 로그인 전후 고객 화면과 관리자 화면에서 마우스를 쓰지 않고 검색 → 필터 → 상세 → 장바구니 → 모의 결제 순서와 회원·상품 관리 흐름을 확인한다.
2. Windows의 NVDA와 Chrome에서 버튼·링크 목록, 선택 상태, 오류 안내를 확인한다. 모바일에서는 VoiceOver 또는 TalkBack으로 같은 기능을 확인한다.
3. 일반 텍스트 명도 대비 4.5 대 1, 큰 텍스트 3 대 1을 기준으로 실제 배경 위의 색을 측정한다. 너비 320 CSS 픽셀에서 내용이나 버튼이 잘리지 않는지 확인한다. [대비 기준](https://www.w3.org/TR/WCAG22/#contrast-minimum)과 [리플로 기준](https://www.w3.org/TR/WCAG22/#reflow)을 적용한다.
4. 발견한 문제마다 화면 주소, 사용한 브라우저와 보조기기, 재현 순서, 예상 동작, 실제 동작, 수정 후 결과를 함께 기록한다.
