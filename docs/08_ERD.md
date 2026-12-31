# ERD

2026-12-28 · v1.0 · [문서 홈](README.md)

목차　[읽는 법](#s0) · [전체 관계](#s1) · [연결 키](#s2) · [실행 환경 확인](#s3)

<a id="s0"></a>

## 읽는 법

원본 ERD의 시작점에서 끝점으로 읽는다. 관계 유형 4는 일대다, 2는 일대일로 해석했다. 그림의 선택성은 개략 표기이며 NULL 허용 여부는 컬럼 사전을 따른다.

<a id="s1"></a>

## 전체 관계

~~~mermaid
erDiagram
  user_grade ||--o{ user_status_history : "before_grade_id"
  customer ||--o{ user_status_history : "admin_id"
  category ||--o{ filter_info : "category_id"
  product_order ||--o{ order_item : "order_id"
  filter ||--o{ filter_info : "f_id"
  customer ||--o{ wishlist : "uid"
  user_status ||--o{ user_status_history : "before_status_id"
  category ||--o{ review_keyword : "category_id"
  user_grade ||--o{ customer : "grade_id"
  review ||--o{ review_keyword_map : "review_id"
  customer ||--o{ search_history : "uid"
  products ||--o{ product_images : "p_id"
  review_keyword ||--o{ review_keyword_map : "keyword_id"
  products ||--o{ product_view_history : "p_id"
  product_option ||--o{ product_cart : "p_id, o_id"
  products ||--o{ wishlist : "p_id"
  product_option ||--o{ order_item : "p_id, o_id"
  customer ||--o{ product_view_history : "uid"
  filter ||--o{ filter_details : "f_id"
  review ||--o{ review_image : "review_id"
  products ||--o{ product_filter : "p_id"
  product_status ||--o{ products : "p_status"
  customer ||--o{ product_cart : "uid"
  customer ||--o{ user_status_history : "uid"
  order_item ||--o| review : "order_item_id"
  products ||--o{ product_info : "p_id"
  category ||--o{ category : "category_high_id"
  user_grade ||--o{ user_status_history : "after_grade_id"
  products ||--o{ product_option_link : "p_id"
  products ||--o{ product_option_link : "linked_p_id"
  product_option ||--o{ product_option_link : "linked_o_id"
  filter ||--o{ product_filter : "f_id"
  products ||--o{ product_discount : "p_id"
  customer ||--o{ product_change_history : "admin_id"
  customer ||--o{ products : "last_update_id"
  customer ||--o{ user_address : "uid"
  customer ||--o{ product_images : "create_id"
  user_status ||--o{ customer : "status_id"
  customer ||--o{ member_admin_note : "admin_id"
  customer ||--o{ member_admin_note : "uid"
  category ||--o{ products : "category_id"
  customer ||--o{ product_order : "uid"
  filter_details ||--o{ product_filter : "f_id, fd_id"
  user_status ||--o{ user_status_history : "after_status_id"
  products ||--o{ product_option : "p_id"
  customer ||--o{ product_images : "last_update_id"
  customer ||--o{ products : "create_id"
  products ||--o{ product_change_history : "p_id"
~~~

<a id="s2"></a>

## 연결 키

|참조 대상|참조 컬럼|
|---|---|
|user_grade.grade_id|user_status_history.before_grade_id|
|customer.uid|user_status_history.admin_id|
|category.category_id|filter_info.category_id|
|product_order.order_id|order_item.order_id|
|filter.f_id|filter_info.f_id|
|customer.uid|wishlist.uid|
|user_status.status_id|user_status_history.before_status_id|
|category.category_id|review_keyword.category_id|
|user_grade.grade_id|customer.grade_id|
|review.review_id|review_keyword_map.review_id|
|customer.uid|search_history.uid|
|products.p_id|product_images.p_id|
|review_keyword.keyword_id|review_keyword_map.keyword_id|
|products.p_id|product_view_history.p_id|
|product_option.p_id, o_id|product_cart.p_id, o_id|
|products.p_id|wishlist.p_id|
|product_option.p_id, o_id|order_item.p_id, o_id|
|customer.uid|product_view_history.uid|
|filter.f_id|filter_details.f_id|
|review.review_id|review_image.review_id|
|products.p_id|product_filter.p_id|
|product_status.ps_id|products.p_status|
|customer.uid|product_cart.uid|
|customer.uid|user_status_history.uid|
|order_item.order_item_id|review.order_item_id|
|products.p_id|product_info.p_id|
|category.category_id|category.category_high_id|
|user_grade.grade_id|user_status_history.after_grade_id|
|products.p_id|product_option_link.p_id|
|products.p_id|product_option_link.linked_p_id|
|product_option.o_id|product_option_link.linked_o_id|
|filter.f_id|product_filter.f_id|
|products.p_id|product_discount.p_id|
|customer.uid|product_change_history.admin_id|
|customer.uid|products.last_update_id|
|customer.uid|user_address.uid|
|customer.uid|product_images.create_id|
|user_status.status_id|customer.status_id|
|customer.uid|member_admin_note.admin_id|
|customer.uid|member_admin_note.uid|
|category.category_id|products.category_id|
|customer.uid|product_order.uid|
|filter_details.f_id, fd_id|product_filter.f_id, fd_id|
|user_status.status_id|user_status_history.after_status_id|
|products.p_id|product_option.p_id|
|customer.uid|product_images.last_update_id|
|customer.uid|products.create_id|
|products.p_id|product_change_history.p_id|

<a id="s3"></a>

## 실행 환경 확인

postController는 posts, mainController의 userId 양수 분기는 orders를 조회한다. 두 테이블은 설계 파일에 없다. shopController는 product_order를 사용한다. 뷰 또는 별칭 존재 여부를 확인해야 한다.
