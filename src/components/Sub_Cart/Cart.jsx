import { hasDiscount } from '../Common/pricing';
import {useEffect, useRef, useState} from 'react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import '../styles/cart.css';
import { useNavigate } from 'react-router';
import QuantityControl from "../Common/QuantityControl";

// 배송 로고
import rocket from '../../assets/images/rocket.svg';
import rocket_fresh from '../../assets/images/rocket_fresh.svg';
import rocket_direct from '../../assets/images/rocket_direct.svg';


import apiClient from "../../apiClient";

function clearSelection(products) {
  return products.map(product => ({ ...product, checked: false }));
}

function Cart() {

  // ======================================
  // 01. 상품 데이터
  // ======================================

  const { loading: authLoading, isLoggedIn, user } = useCustomerAuth();
  const uid = user?.userInfo?.uid;
  const [products, setProducts] = useState([]);
  const tabChanged = useRef(false);
  const [deletingIds, setDeletingIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const [updating, setUpdating] = useState(false);
  const busy = updating || deletingIds.length > 0;

  const handleQuantityChange = async (id, quantity) => {
    if (busy) return;
    setUpdating(true);
    try {
      await apiClient.patch('/api/cart/items/' + id, { quantity });
      setProducts(rows => rows.map(row => row.id === id ? { ...row, quantity } : row));
    } catch (error) {
      window.alert(error.response?.data?.message || '수량을 저장하지 못했습니다.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async ids => {
    if (busy || !ids.length) return;
    setDeletingIds(ids);
    const results = await Promise.allSettled(ids.map(id => apiClient.delete('/api/cart/items/' + id)));
    const deleted = new Set(ids.filter((id, i) => results[i].status === 'fulfilled'));
    setProducts(rows => rows.filter(row => !deleted.has(row.id)));
    setDeletingIds([]);
    if (deleted.size !== ids.length) window.alert('삭제하지 못한 상품이 있습니다. 다시 시도해 주세요.');
  };

  const handleOrder = () => {
    if (!canOrder) return;
    navigate('/sub/order_payment', { state: { products: selectedProducts } });
  };

  useEffect(() => {
    if (authLoading) return;
    const controller = new AbortController();
    setProducts([]);
    setError('');
    if (!isLoggedIn) {
      setIsLoading(false);
      setError('로그인 후 장바구니를 확인해 주세요.');
      return () => controller.abort();
    }
    setIsLoading(true);
    apiClient.get('/api/cart/getCart', { signal: controller.signal })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('Invalid cart response');
        setProducts(data.map(item => ({ ...item, checked: !tabChanged.current && item.available && item.checked })));
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setError(error.response?.data?.message || '장바구니 목록을 불러오지 못했습니다.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [authLoading, isLoggedIn, uid]);

  const toggleProduct = id => {
    setProducts(current => current.map(product =>
      product.id === id ? { ...product, checked: !product.checked } : product
    ));
  };

  // ======================================
  // 02. 배송 탭 상태 및 데이터
  // ======================================

  const [deliverytab, setDeliveryTab] = useState(1);

  const handleTabChange = (nextTab) => {
    if (nextTab === deliverytab) return;
    tabChanged.current = true;
    setDeliveryTab(nextTab);
    setProducts(clearSelection);
  };

  const deliveryInfo = {
    1: {
      name: '로켓배송',
      image: rocket,
      className: 'rocket'
    },
    2: {
      name: '로켓프레시',
      image: rocket_fresh,
      className: 'rocket_fresh'
    },
    3: {
      name: '로켓직구',
      image: rocket_direct,
      className: 'rocket_direct'
    },
    4: {
      name: '판매자배송',
      image: null,
      className: 'seller'
    }
  };

  // 현재 선택된 배송 정보
  const currentDelivery = deliveryInfo[deliverytab];

  // 현재 탭에 표시할 상품
  const currentProducts = products.filter(product => product.deliveryType === deliverytab);

  // 선택된 상품 개수
  const selectedCount = currentProducts.filter(
    product => product.checked
  ).length;


  // ======================================
  // 03. 주문 예상 금액 (임시 데이터)
  // ======================================

  const selectedProducts = currentProducts.filter(product => product.checked);
  const canOrder = !busy && selectedProducts.length > 0 &&
    selectedProducts.every(item => item.available && item.quantity <= item.stock);
  const unavailableIds = currentProducts.filter(item => !item.available).map(item => item.id);
  const totalOriginalPrice = selectedProducts.reduce((sum, product) => sum + product.originalPrice * product.quantity, 0);
  const coupangDiscount = selectedProducts.reduce((sum, product) => sum + (product.originalPrice - product.price) * product.quantity, 0);
  const couponDiscount = 0;
  const deliveryFee = 0;

  // 총 할인 금액
  const totalDiscount = coupangDiscount + couponDiscount;

  // 최종 주문 금액
  const totalPrice =
    totalOriginalPrice - totalDiscount + deliveryFee;


  return (
    <main>
      <section className="cart section_wrap">

        {/* =================================
            04. 왼쪽 장바구니 영역
        ================================= */}

        <section className="cart_L">
          <h2>장바구니({products.length})</h2>
          {/* 배송 종류 탭 */}
          <div className="delivery_tab">
            {Object.entries(deliveryInfo).map(([id, delivery]) => (
              <button
                type="button"
                key={id}
                className={`rocket_btn ${deliverytab === Number(id) ? 'active' : ''}`}
                onClick={() => handleTabChange(Number(id))}
              >
                {delivery.image ? <img src={delivery.image} alt={delivery.name}/> : <span>{delivery.name}</span>}
              </button>
            ))}
          </div>
          {/* =================================
              05. 배송 종류별 상품 영역
          ================================= */}
          <div id={`tab${deliverytab}`} className={`delivery_content ${currentDelivery.className}`}>
            {/* 배송 안내 문구 */}
            {deliverytab !== 4 && <p className="delivery_notice">{currentDelivery.name} 상품 - 무료 배송</p>}
            {/* 전체 선택 영역 */}
            <div className="cart_select">
              <label>
                <input type="checkbox" checked={currentProducts.length > 0 && selectedCount === currentProducts.length} onChange={event => setProducts(current => current.map(product => product.deliveryType === deliverytab ? { ...product, checked: event.target.checked } : product))} />
                <span>전체 선택 ({selectedCount}/{currentProducts.length})</span>
              </label>
              <button type="button" disabled={busy || !selectedCount} onClick={() => handleDelete(selectedProducts.map(item => item.id))}>선택 삭제</button>
              <button type="button" disabled={busy || !unavailableIds.length} onClick={() => handleDelete(unavailableIds)}>품절 · 판매 종료 상품 전체 삭제</button>
            </div>


            {/* =================================
                06. 상품 목록
            ================================= */}

            {currentProducts.length > 0 ? (
              <div className="cart_list">
                {currentProducts.map((product) => (
                  <div className="cart_item" key={product.id}>
                    <input type="checkbox" checked={product.checked} onChange={() => toggleProduct(product.id)} aria-label={`${product.name} 선택`}/>
                    <img className="product_img" src={product.image} alt={product.name}/>
                    <div className="product_info">
                      <p className="product_name">{product.name}{product.optionName && ' · ' + product.optionName}</p>
                      {!product.available && <strong>품절 또는 판매 종료</strong>}
                      {product.available && product.quantity > product.stock && <strong>남은 수량 {product.stock}개</strong>}
                      <div className="product_bottom">
                        {hasDiscount(product.originalPrice, product.price) && (
                          <del className="original_price">{product.originalPrice.toLocaleString()}원</del>
                        )}
                        <div className="price_box">
                          <strong className="price">{product.price.toLocaleString()}원</strong>
                          {hasDiscount(product.originalPrice, product.price) && Number(product.discount) > 0 && (
                            <span className="discount">{product.discount}%</span>
                          )}
                          <span className="unit_price">{product.unitPrice}</span>
                        </div>


                        {/* 수량 조절 */}
                        <QuantityControl value={Number(product.quantity)} max={product.stock} disabled={busy || !product.available} onChange={(newQuantity) => handleQuantityChange(product.id, newQuantity)}/>
                      </div>
                    </div>
                    {/* 상품 삭제 */}
                    <button
                      type="button"
                      className="delete_btn"
                      aria-label="상품 삭제"
                      disabled={busy}
                      onClick={() => handleDelete([product.id])}
                    />
                  </div>
                ))}
              </div>
            ) : (

              /* 빈 장바구니 */
              <div className="empty_cart">
                <p><strong>{isLoading || authLoading ? '장바구니를 불러오는 중입니다.' : error || '장바구니에 담긴 상품이 없습니다.'}</strong></p>
                <p>{isLoading || authLoading || error ? '' : '마음에 드는 상품을 찾아 장바구니에 담아보세요.'}</p>
              </div>
            )}


            {/* =================================
                07. 상품 추가 안내
            ================================= */}

              <div className="add_alert">
                <button type="button" onClick={() => navigate('/sub/productList?delivery=' + deliverytab)} className="add" aria-label="상품 추가">
                  {currentDelivery.name} 상품 추가하기
                  {' '}
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
          </div>
        </section>


        {/* =================================
            08. 오른쪽 주문 예상 금액
        ================================= */}

        <section className="cart_R">
          <div className="price_inner">
            <h3>주문 예상 금액</h3>
            {/* 총 선택 상품 금액 */}
            <div className="price_row">
              <span>총 선택 상품 금액</span>
              <strong>{totalOriginalPrice.toLocaleString()}원</strong>
            </div>


            {/* 할인 금액 */}
            <div className="discount_area">
              <div className="price_row total_discount">
                <span>총 할인 금액</span>
                <strong>
                  - {totalDiscount.toLocaleString()}원
                </strong>
              </div>

              <div className="price_row sub_discount">
                <span>쿠팡 할인</span>
                <span>
                  - {coupangDiscount.toLocaleString()}원
                </span>
              </div>

              <div className="price_row sub_discount">
                <span>쿠폰 할인</span>
                <span>
                  - {couponDiscount.toLocaleString()}원
                </span>
              </div>
            </div>


            {/* 배송비 */}
            <div className="price_row delivery_price">
              <span>배송비</span>
              <strong>
                +{deliveryFee.toLocaleString()}원
              </strong>
            </div>


            {/* 최종 주문 금액 */}
            <div className="price_row total_price">
              <span>총 주문 금액</span>
              <strong>{totalPrice.toLocaleString()}원</strong>
            </div>
          </div>


          {/* 주문하기 버튼 */}
          <button type="button" className="order_btn" onClick={handleOrder}
            disabled={!canOrder}>
            주문하기
          </button>
        </section>
      </section>
    </main>
  );
}

export default Cart;
