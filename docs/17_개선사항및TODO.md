# 개선사항및TODO

2026-12-28 · v1.0 · [문서 홈](README.md)

목차　[우선순위 제안](#s0) · [검증 범위](#s1)

<a id="s0"></a>

## 우선순위 제안

|순위|근거|후속 작업과 완료 기준|
|---|---|---|
|P0|memberController.join 상시 501|가입을 비활성으로 안내하거나 서버 저장·중복 검사 후 가입과 로그인 연속 검증|
|P0|OrderPayment 모의 처리|시연에서 모의 안내 유지. 실거래 요구 시 주문 저장·재고 예약·취소 범위부터 합의|
|P0|apiClient.js, app.js, adminProductController.js 로컬 주소|외부 배포 전 주소·CORS 분리, 외부 단말에서 요청과 이미지 확인|
|P0|mainController 공개 userId 분기와 orders 참조|개인화 필요 여부를 결정하고 본인 데이터 범위 및 실제 테이블명 검증|
|P1|postRoutes 공개 쓰기와 ERD에 없는 posts|사용 여부 확인 후 미사용 경로 정리 또는 쓰기 권한과 스키마 확정|
|P1|Login.jsx 및 useAddToCart.js|복귀 경로와 쿼리·선택값 유지 범위를 정하고 비회원 담기 회귀 테스트|
|P1|memberController의 기존 평문 비교 분기|레거시 계정 이전 완료 확인 후 호환 분기 제거 검토|
|P1|AdminAuthContext의 조회 오류 시 키 삭제|일시 장애와 만료를 구분할지 결정하고 고객 세션 영향 확인|
|P1|adminDashBoardController.orderCount|통계 명칭과 실제 상품 상태 집계 통일|
|P2|SCR-005, SCR-006, SCR-011, SCR-012|본문을 구현하거나 노출 메뉴 정리|
|P2|SCR-024|번호 누락 시 목록 복귀 또는 안내 동작 확정|

<a id="s1"></a>

## 검증 범위

정적 비교에서 게시글 두 동작 외에는 프론트 URL 참조를 확인했다. 회원 상태 변경의 memberIds, 장바구니의 q와 quantity 구분, 상품 저장의 payload와 파일 키를 대조했다. 모든 입력 타입, 실제 DB 제약, 모든 화면별 응답 렌더링 일치 여부는 통합 테스트가 필요하다.
