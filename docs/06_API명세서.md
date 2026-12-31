# API명세서

2026-12-28 · v1.0 · [문서 홈](README.md)

목차　[전송 규칙](#s0) · [요청과 응답](#s1) · [복합 입력](#s2) · [예시](#s3) · [코드 연결](#s4)

<a id="s0"></a>

## 전송 규칙

기본 API 주소는 apiClient.js에서 설정하며 REACT_APP_API_URL로 변경할 수 있다. 경로의 :이름은 실제 식별자로 치환한다. GET 입력은 쿼리, 나머지는 기본 application/json 본문이다. 회원·관리자는 Authorization: Bearer <token>이 필요하다. 성공 기본값은 200이다. 오류 열은 컨트롤러에 직접 명시된 대표 코드이며 인증 401, 관리자 권한 403, 업로드 400 및 서버 장애는 별도다.

<a id="s1"></a>

## 요청과 응답

|ID|동작|요청|권한|입력|응답 주요 필드|오류|
|---|---|---|---|---|---|---|
|API-001|로그인|POST /api/member/login|공개|id, password 문자열|token, isLoggedIn, adminYn, user|400, 401|
|API-002|현재 사용자|GET /api/member/me|회원|—|isLoggedIn, adminYn, user|401|
|API-003|내 주문과 추천|GET /api/member/mypage|회원|section=orders/frequent/recommendations, page|orders, frequent, recommendations|—|
|API-004|가입 요청|POST /api/member/join|공개|email, password, user_name, tel_no|501 message (미제공)|501|
|API-005|재구매|GET /api/main/reorder|공개|userId, categoryId, limit 기본 10|상품 배열|500|
|API-006|특가|GET /api/main/sale|공개|categoryId, onlyDiscount=0이면 제한 해제, limit 기본 12|상품 배열|500|
|API-007|상품 목록|GET /api/product/list/:id|공개|categoryId 선택, 경로 id는 루트|상품 배열|400, 500|
|API-008|카테고리|GET /api/product/list/categories/:id|공개|경로 id=0 전체 진입|분류 배열|400, 500|
|API-009|고객 필터|GET /api/product/list/filters/:id|공개|categoryId 또는 경로 id|필터 배열|400, 500|
|API-010|상품 상세|GET /api/product/detail/:id|공개|경로 id 숫자 또는 food/baby|상품 속성, images, info, options, reviews, recommendations|400, 404|
|API-011|내 장바구니|GET /api/cart/getCart|회원|—|id, productId, optionId, quantity, checked 등 행 배열|500|
|API-012|담기|POST /api/cart/items|회원|productId, q 기본 1, optionId 선택|신규 201 / 합산 200 added, quantity, message|400, 401, 409, 500|
|API-013|수량 변경|PATCH /api/cart/items/:cartId|회원|quantity 양의 정수|quantity|400, 409|
|API-014|항목 제거|DELETE /api/cart/items/:cartId|회원|—|204 본문 없음|400, 500|
|API-015|대시보드|GET /api/adminDashBoard/getData|관리자|—|outOfStock, lowStock, productCount, productStatusCounts, hiddenCount, orderCount|—|
|API-016|상품 현황|GET /api/adminProduct/getData|관리자|—|productCount, normalCount, listData, category, pagination 등|—|
|API-017|상품 검색|GET /api/adminProduct/searchList|관리자|page, category, search_text, status, price_min, price_max|ListData, pagination (5건)|—|
|API-018|분류 조회|GET /api/adminProduct/categories|관리자|—|분류 배열|500|
|API-019|분류별 필터|GET /api/adminProduct/filters/:category_id|관리자|—|필터 배열|400, 500|
|API-020|운영 상품 상세|GET /api/adminProduct/detail/:p_id|관리자|—|product, images, options 등|400, 404, 500|
|API-021|상품 삭제|DELETE /api/adminProduct/deleteData|관리자|p_id|message, p_id, affectedRows|400, 404, 500|
|API-022|상품 일괄 변경|PUT /api/adminProduct/bulkStatusUpdate|관리자|productIds 배열, statusCode, viewYn|message, updatedCount|400, 404, 500|
|API-023|상품 등록|POST /api/adminProduct/createData|관리자|multipart 상세 아래|임시 201 / 정식 200 message, p_id, p_code|400, 409, 500|
|API-024|상품 수정|PUT /api/adminProduct/updateData/:p_id|관리자|multipart 및 existingImages|message, p_id, p_code|400, 404, 409, 500|
|API-025|회원 통계|GET /api/adminMember/getData|관리자|—|totalMember, todayNewMember, activeMember, needManageMember|500|
|API-026|회원 검색|GET /api/adminMember/searchList|관리자|회원 조건, page, pageSize 기본 5|ListData, memberList, pagination|500|
|API-027|회원 내보내기|GET /api/adminMember/export|관리자|회원 조건|UTF-8 CSV|500|
|API-028|회원 상세|GET /api/adminMember/detail/:m_id|관리자|—|member 객체와 내부 recent_orders, order_count, review_count 등|400, 404, 500|
|API-029|회원 탈퇴|DELETE /api/adminMember/deleteData|관리자|memberIds 배열|deletedCount|400, 500|
|API-030|회원 상태 변경|PUT /api/adminMember/bulkStatusUpdate|관리자|memberIds 배열, status, status_reason|updatedCount|400, 500|
|API-031|게시글 목록|GET /api/posts/|공개|—|id 역순 배열|500|
|API-032|게시글 작성|POST /api/posts/|공개|title, content|201 id, title, content|400, 500|

<a id="s2"></a>

## 복합 입력

회원 조건은 search_text, level, joinPeriod(일), status, sort(level_desc)다. 상품 저장은 FormData에 JSON 문자열 payload와 thumb·main 각 1개, sub·detail 각 최대 10개를 보낸다. 파일당 10MB 제한이다. payload 주요 키는 productName, categoryId, originalPrice, sellingPrice, stockQty, options, notices, filters, shippingAddress, returnAddress, saveMode다. DRAFT는 비노출로 저장한다.

<a id="s3"></a>

## 예시

API-012 요청과 신규 응답 예시다. 숫자는 설명용이다.

~~~json
{"productId":12,"optionId":34,"q":2}
~~~

~~~json
{"added":true,"quantity":2,"message":"장바구니에 상품 2개를 담았습니다."}
~~~

API-013 재고 충돌(409)

~~~json
{"message":"재고나 판매 상태가 변경되었습니다. 장바구니를 새로고침해 주세요."}
~~~

<a id="s4"></a>

## 코드 연결

서버 함수 경로의 기준은 ../back_end/src/controllers다. 호출부는 URL 문자열이 있는 위치이며 공통 훅과 하위 컴포넌트를 포함한다.

|ID|프론트 호출|라우터|컨트롤러|
|---|---|---|---|
|API-001|src/context/jwtAuth.js|../back_end/src/routes/memberRoutes.js|memberController.js#login|
|API-002|src/context/jwtAuth.js|../back_end/src/routes/memberRoutes.js|memberController.js#getCurrentUser|
|API-003|src/components/Sub_MyPage/MyPage.jsx|../back_end/src/routes/memberRoutes.js|shopController.js#getMyPage|
|API-004|src/components/Sub_SignUp/SignUp.jsx|../back_end/src/routes/memberRoutes.js|memberController.js#join|
|API-005|src/layout/Main.jsx, src/components/Main/Contents05.jsx|../back_end/src/routes/mainRoutes.js|mainController.js#getReorderItems|
|API-006|src/components/Main/Contents02.jsx|../back_end/src/routes/mainRoutes.js|mainController.js#getSaleItems|
|API-007|src/components/Sub_ProductList/ProductList.jsx|../back_end/src/routes/productRoutes.js|productController.js#getProduct|
|API-008|src/components/Sub_ProductList/ProductList.jsx|../back_end/src/routes/productRoutes.js|productController.js#getProductCategories|
|API-009|src/components/Sub_ProductList/ProductList.jsx|../back_end/src/routes/productRoutes.js|productController.js#getProductFilters|
|API-010|src/components/Sub_OrderPayment/OrderPayment.jsx, src/components/Sub_ProductDetail/ProductDetail.jsx|../back_end/src/routes/productRoutes.js|shopController.js#getProductDetail|
|API-011|src/components/Sub_Cart/Cart.jsx, src/components/Sub_OrderPayment/OrderPayment.jsx|../back_end/src/routes/cartRoutes.js|cartController.js#getCart|
|API-012|src/components/Common/useAddToCart.js|../back_end/src/routes/cartRoutes.js|cartController.js#addItem|
|API-013|src/components/Sub_Cart/Cart.jsx|../back_end/src/routes/cartRoutes.js|cartController.js#updateQuantity|
|API-014|src/components/Sub_Cart/Cart.jsx|../back_end/src/routes/cartRoutes.js|cartController.js#deleteItem|
|API-015|src/components/Admin_DashBoard/Admin_DashBoard.jsx|../back_end/src/routes/adminDashBoardRoutes.js|adminDashBoardController.js#getDashBoard|
|API-016|src/components/Admin_Product/Admin_Product_List.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#getProduct|
|API-017|src/components/Admin_Product/Admin_Product_List.jsx, src/components/Admin_Product/Admin_Product_Option.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#getProductList|
|API-018|src/components/Admin_Product/Admin_Product_Regist.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#getCategories|
|API-019|src/components/Admin_Product/Admin_Product_Regist.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#getCategoryFilters|
|API-020|src/components/Admin_Product/Admin_Product_Detail.jsx, src/components/Admin_Product/Admin_Product_Regist.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#getProductDetail|
|API-021|src/components/Admin_Product/Admin_Product_List.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#deleteProduct|
|API-022|src/components/Admin_Product/Admin_Product_Detail.jsx, src/components/Admin_Product/Admin_Product_List.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#updateProductStatuses|
|API-023|src/components/Admin_Product/Admin_Product_Regist.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#createProduct|
|API-024|src/components/Admin_Product/Admin_Product_Regist.jsx|../back_end/src/routes/adminProductRoutes.js|adminProductController.js#updateProduct|
|API-025|src/components/Admin_Member/Admin_Member_List.jsx|../back_end/src/routes/adminMemberRoutes.js|adminMemberController.js#getMember|
|API-026|src/components/Admin_Member/Admin_Member_List.jsx|../back_end/src/routes/adminMemberRoutes.js|adminMemberController.js#getMemberList|
|API-027|src/components/Admin_Member/Admin_Member_List.jsx|../back_end/src/routes/adminMemberRoutes.js|adminMemberController.js#exportMembers|
|API-028|src/components/Admin_Member/Admin_Member_Detail.jsx|../back_end/src/routes/adminMemberRoutes.js|adminMemberController.js#getMemberDetail|
|API-029|src/components/Admin_Member/Admin_Member_List.jsx|../back_end/src/routes/adminMemberRoutes.js|adminMemberController.js#deleteMembers|
|API-030|src/components/Admin_Member/Admin_Member_Detail.jsx, src/components/Admin_Member/Admin_Member_List.jsx|../back_end/src/routes/adminMemberRoutes.js|adminMemberController.js#updateMemberStatuses|
|API-031|호출 미확인|../back_end/src/routes/postRoutes.js|postController.js#getPosts|
|API-032|호출 미확인|../back_end/src/routes/postRoutes.js|postController.js#createPost|
