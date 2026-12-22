import React, { useState, useRef, useEffect } from 'react';
import {useNavigate, useParams} from 'react-router';
import { jwtDecode } from 'jwt-decode';
import View2 from '../../assets/images/view2.svg';
import View3 from '../../assets/images/view3.svg';
import rocket from '../images/product_list/rocket.svg';
import cart from '../images/product_list/productlist_cart_icon.svg';
import Down from '../../assets/images/down_arrow_icon.svg';
import star from '../images/product_list/star.svg';
import '../styles/product_list.scss';
import ProductFilter from '../Sub_ProductList/ProductFilter';
import ProductTop from './ProductTop';
import apiClient from '../../apiClient';
import {useCustomerAuth} from "../../context/CustomerAuthContext";

const SORT_OPTIONS = [
  '추천순',
  '낮은가격순',
  '높은가격순',
  '판매량순',
  '할인율순',
  '신상품순',
];

const isRatingFilter = name => /(평점|별점|rating)/i.test(name || '');


const matchesRatingOption = (rating, label) => {
  const numbers = (String(label).match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (numbers.length >= 2 && /~|～|〜|부터.*까지|[-–—]/.test(label)) {
    return rating >= numbers[0] && rating < numbers[1];
  }
  if (numbers.length !== 1) return false;
  if (/이상|부터|>=|≥/.test(label)) {
    return /초과|(^|[^<])>(?![=])/.test(label) ? rating > numbers[0] : rating >= numbers[0];
  }
  if (/이하|미만|<=|≤/.test(label)) {
    return /미만|(^|[^>])<(?![=])/.test(label) ? rating < numbers[0] : rating <= numbers[0];
  }
  return rating === numbers[0];
};

function ProductSearchList() {
  const [categories, setCategories] = useState([]);
  const [categoryTab, setCategoryTab] = useState(0);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);
  const [categoryError, setCategoryError] = useState('');
  const [productError, setProductError] = useState('');
  const [filterError, setFilterError] = useState('');
  const {loading, isLoggedIn,user} = useCustomerAuth();
  const { id = 0 } = useParams();

  // PC 상품 열 개수 (기본값: 3열, 선택 가능: 3열 / 4열)
  const [columnCount, setColumnCount] = useState(3);

  // 왼쪽 필터에서 선택된 세부 옵션 목록
  const [selectedFilters, setSelectedFilters] = useState([]);

  // 정렬 드롭다운 상태
  const [sortOption, setSortOption] = useState('추천순');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const tabRef = useRef(null);
  const sortWrapRef = useRef(null);
  const dragStateRef = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const updateScrollMask = () => {
    const el = tabRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;

    if (scrollWidth <= clientWidth + 1) {
      setIsAtStart(true);
      setIsAtEnd(true);
      return;
    }

    setIsAtStart(scrollLeft <= 1);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
  };

  useEffect(() => {
      console.log('user : ',user);
      console.log('isLoggedIn : ',isLoggedIn);

    updateScrollMask();
    window.addEventListener('resize', updateScrollMask);
    return () => window.removeEventListener('resize', updateScrollMask);
  }, []);

  // 정렬 드롭다운 바깥 클릭 시 닫기
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (sortWrapRef.current && !sortWrapRef.current.contains(e.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleMouseDown = (e) => {
    const el = tabRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDragging: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    const drag = dragStateRef.current;
    const el = tabRef.current;
    if (!drag.isDragging || !el) return;

    const x = e.pageX - el.offsetLeft;
    if (Math.abs(x - drag.startX) > 5) {
      drag.moved = true;
    }
    el.scrollLeft = drag.scrollLeft - (x - drag.startX) * 1.5;
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.isDragging = false;
  };

  const handleClick = (id) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    setCategoryTab(Number(id));
  };


  const handleSelectSort = (e, option) => {
    e.preventDefault();
    setSortOption(option);
    setIsSortOpen(false);
  };

  useEffect(() => {
    const controller = new AbortController();
    setIsLoadingCategories(true);
    setCategoryError('');
    setCategoryTab(0);
    apiClient.get(`/api/product/list/categories/${id}`, { signal: controller.signal })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('카테고리 응답 형식이 올바르지 않습니다.');
        setCategories([...data.map(item => ({
          id: Number(item.id),
          name: item.name,
          breadcrumb: item.name,
          parentName: item.parent_name,
        }))]);
        setCategoryError('');
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error('패밀리 카테고리 조회 실패', error);
        setCategoryError(error.response?.data?.message || '카테고리를 불러오지 못했습니다.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingCategories(false);
      });
    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (isLoadingCategories || categoryError) return undefined;
    const controller = new AbortController();
    setIsLoadingProducts(true);
    setProductError('');
    apiClient.get(`/api/product/list/${id}`, {
      params: { categoryId: categoryTab || 0 },
      signal: controller.signal,
    })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('상품 목록 응답 형식이 올바르지 않습니다.');
        setProducts(data);
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error('패밀리 상품 조회 실패', error);
        setProductError(error.response?.data?.message || '상품을 불러오지 못했습니다.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingProducts(false);
      });
    return () => controller.abort();
  }, [id, categoryTab, isLoadingCategories, categoryError]);

  const navigate = useNavigate();

  // 상품 상세 페이지 이동
  const handleProductClick = (id) => {
    navigate(`/sub/product_detail_baby/${id}`);
  };

  const cartPendingRef = useRef(false);
  const [isAddingCart, setIsAddingCart] = useState(false);

  const handleCartAdd = async (id) => {
    if (loading || cartPendingRef.current) return;
    if (!isLoggedIn) {
      window.alert('로그인 후 장바구니를 이용해 주세요.');
      navigate('/login');
      return;
    }
    cartPendingRef.current = true;
    setIsAddingCart(true);
    try {
      const { data } = await apiClient.post('/api/cart/items', { productId: id });
      window.alert(data.message || '장바구니에 상품 1개를 담았습니다.');
    } catch (error) {
      window.alert(error.response?.data?.message || '장바구니에 담지 못했습니다. 다시 시도해 주세요.');
      if (error.response?.status === 401) navigate('/login');
    } finally {
      cartPendingRef.current = false;
      setIsAddingCart(false);
    }
  };
  return (
    <>
      <main>
        <section className="section_wrap product_list_page">

          {/* 하단 */}
          <article className="product_list_wrap bottom">

            <div className="bottom_main">

              <div className="bottom_R">
                {/* 카테고리별 컨텐츠 */}
                <div className="category_content">

                <div className="category_diaper">

                </div>
              </div>
            </div>
          </div>
          </article>
        </section>
      </main>
    </>
  );
}

export default ProductSearchList;
