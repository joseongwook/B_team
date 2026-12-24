// [역할] 상품의 옵션별 정보를 편집합니다.
// [흐름] 옵션 행이 바뀌면 수정된 목록을 상위 등록 화면에 전달합니다.

import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import ProductSelectTable from '../Common/ProductSelectTable';
import apiClient from '../../apiClient';

function AdminProductOption({ onClose, onSave, existingOptions = [], currentProductId = null }) {
    const [optionType, setOptionType] = useState('DIRECT');
    const [options, setOptions] = useState(existingOptions);
    const [search, setSearch] = useState('');
    const [products, setProducts] = useState([]);
    const [productsById, setProductsById] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoadingProducts, setIsLoadingProducts] = useState(true);
    const [productLoadError, setProductLoadError] = useState('');
    const [selectedProductIds, setSelectedProductIds] = useState([]);
    const [optionName, setOptionName] = useState('');
    const [skuCode, setSkuCode] = useState('');
    const [priceDelta, setPriceDelta] = useState('0');
    const [stockQty, setStockQty] = useState('');
    const [isDefault, setIsDefault] = useState(false);
    const [validationMessage, setValidationMessage] = useState('');

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    useEffect(() => {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(async () => {
            setIsLoadingProducts(true);
            setProductLoadError('');
            try {
                const response = await apiClient.get('/api/adminProduct/searchList', {
                    params: {
                        page: currentPage,
                        search_text: search.trim() || undefined,
                    },
                    signal: controller.signal,
                });
                if (!Array.isArray(response.data?.ListData)) {
                    throw new Error('상품 목록 응답 형식이 올바르지 않습니다.');
                }

                const loadedProducts = response.data.ListData
                    .filter((product) => Number(product.p_id) !== Number(currentProductId))
                    .map((product) => ({
                    product_id: product.p_id,
                    product_name: product.p_name,
                    brand_name: product.brand_name,
                    thumb_image: product.image,
                    category_name: [product.high_category_name, product.category_name]
                        .filter(Boolean)
                        .join(' · '),
                    stock: product.qty == null ? 0 : Number(product.qty),
                }));
                setProducts(loadedProducts);
                setProductsById((current) => ({
                    ...current,
                    ...Object.fromEntries(loadedProducts.map((product) => [product.product_id, product])),
                }));
                const pageCount = Number(response.data.pagination?.totalPage);
                setTotalPages(Number.isInteger(pageCount) && pageCount > 0 ? pageCount : 1);
            } catch (error) {
                if (controller.signal.aborted) return;
                console.error('옵션 연결용 상품 목록 조회 실패', error);
                setProducts([]);
                setProductLoadError('상품 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
            } finally {
                if (!controller.signal.aborted) setIsLoadingProducts(false);
            }
        }, 300);

        return () => {
            window.clearTimeout(timeoutId);
            controller.abort();
        };
    }, [currentPage, currentProductId, search]);

    const addDirectOption = () => {
        const name = optionName.trim();
        const stock = Number(stockQty);
        const additionalPrice = Number(priceDelta);
        if (!name || !skuCode.trim() || stockQty === '' || !Number.isInteger(stock) || stock < 0
            || !Number.isFinite(additionalPrice) || additionalPrice < 0) {
            setValidationMessage('옵션명, SKU 코드, 0 이상의 정수 재고와 추가 금액을 입력해 주세요.');
            return;
        }
        if (options.some((option) => (
            option.type === 'DIRECT'
            && (option.skuCode === skuCode.trim() || option.optionName === name)
        ))) {
            setValidationMessage('이미 등록한 옵션명 또는 SKU 코드입니다.');
            return;
        }

        setValidationMessage('');
        const nextOptions = options.map((option) => (
            isDefault && option.type === 'DIRECT'
                ? { ...option, isDefault: false }
                : option
        ));
        nextOptions.push({
            id: `direct-${Date.now()}`,
            type: 'DIRECT',
            optionName: name,
            skuCode: skuCode.trim(),
            priceDelta: additionalPrice,
            stockQty: stock,
            isDefault: isDefault || !nextOptions.some((option) => option.type === 'DIRECT' && option.isDefault),
        });
        setOptions(nextOptions);
        setOptionName('');
        setSkuCode('');
        setPriceDelta('0');
        setStockQty('');
        setIsDefault(false);
    };

    const addLinkedProducts = () => {
        const selectedProducts = selectedProductIds
            .map((productId) => productsById[productId])
            .filter(Boolean);
        const existingLinkedIds = new Set(
            options.filter((option) => option.type === 'LINKED').map((option) => option.linkedProductId)
        );
        const linkedOptions = selectedProducts
            .filter((product) => !existingLinkedIds.has(product.product_id))
            .map((product) => ({
                id: `linked-${product.product_id}`,
                type: 'LINKED',
                optionName: product.product_name,
                linkedProductId: product.product_id,
                linkedProduct: product,
            }));

        setOptions((current) => [...current, ...linkedOptions]);
        setSelectedProductIds([]);
    };

    const removeOption = (id) => {
        setOptions((current) => {
            const removedOption = current.find((option) => option.id === id);
            const remainingOptions = current.filter((option) => option.id !== id);
            if (removedOption?.isDefault) {
                const nextDefault = remainingOptions.find((option) => option.type === 'DIRECT');
                return remainingOptions.map((option) => (
                    option === nextDefault ? { ...option, isDefault: true } : option
                ));
            }
            return remainingOptions;
        });
    };

    return (
        <div className="product_option_overlay" onMouseDown={onClose}>
            <div className="product_option" onMouseDown={(event) => event.stopPropagation()}>
            <div className="product_option_title">
                <h2>상품 옵션 구성</h2>
                <p>직접 옵션 SKU를 만들거나 기존 상품을 옵션으로 연결할 수 있습니다.</p>
            </div>

            <div className="product_option_types">
                <button type="button" className={optionType === 'DIRECT' ? 'active' : ''} onClick={() => { setOptionType('DIRECT'); setValidationMessage(''); }}>직접 옵션 / 재고 SKU</button>
                <button type="button" className={optionType === 'LINKED' ? 'active' : ''} onClick={() => { setOptionType('LINKED'); setValidationMessage('');}}>기존 상품 연결</button>
            </div>

            {optionType === 'DIRECT' ? (
                <section className="product_option_direct">
                    <p className="product_option_help">색상·사이즈별 재고를 입력합니다. 직접 옵션의 재고는 이 옵션에 저장됩니다.</p>
                    <div className="product_option_direct_fields">
                        <label>옵션명
                            <input type="text" value={optionName} onChange={(event) => setOptionName(event.target.value)} placeholder="예: 검정 / M"/>
                        </label>
                        <label>SKU 코드
                            <input type="text" value={skuCode} onChange={(event) => setSkuCode(event.target.value)} placeholder="고유한 SKU 코드" required/>
                        </label>
                        <label>추가 금액
                            <input type="number" min="0" value={priceDelta} onChange={(event) => setPriceDelta(event.target.value)}/>
                        </label>
                        <label>재고 수량
                            <input type="number" min="0" step="1" value={stockQty} onChange={(event) => setStockQty(event.target.value)} placeholder="0"/>
                        </label>
                    </div>
                    <div className="product_option_direct_actions">
                        <label>
                            <input type="checkbox" checked={isDefault} onChange={(event) => setIsDefault(event.target.checked)}/>
                            기본 옵션으로 지정
                        </label>
                        <button type="button" className="product_option_add_btn" onClick={addDirectOption}>
                            직접 옵션 추가
                        </button>
                    </div>
                    {validationMessage && <p className="product_option_error">{validationMessage}</p>}
                </section>
            ) : (
                <section className="product_option_linked">
                    <p className="product_option_help">
                        등록된 상품을 검색해 옵션으로 연결합니다. 연결된 상품의 가격과 재고는 해당 상품에서 관리합니다.
                    </p>
                    <div className="product_option_search">
                        <label className="product_option_search_title" htmlFor="option-product-search">
                            상품명 / 상품번호 검색
                        </label>
                        <div className="product_option_search_input">
                            <input id="option-product-search" type="text" value={search} onChange={(event) => {
                                    setSearch(event.target.value);
                                    setCurrentPage(1);
                                    setProducts([]);
                                    setIsLoadingProducts(true);
                                }} placeholder="상품명 또는 상품번호를 입력하세요." />
                            <FontAwesomeIcon icon={faSearch} className="product_option_search_icon" />
                        </div>
                    </div>
                    <ProductSelectTable data={products} selectedIds={selectedProductIds} onChange={setSelectedProductIds} maxVisibleRows={3} emptyMessage={ isLoadingProducts? '상품을 불러오는 중입니다.' : productLoadError? '상품 목록을 표시할 수 없습니다.': '검색된 상품이 없습니다.'}/>
                    {productLoadError && <p className="product_option_error">{productLoadError}</p>}
                    <div className="product_option_pagination">
                        <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={isLoadingProducts || currentPage <= 1}>이전</button>
                        <span>{currentPage} / {totalPages}</span>
                        <button type="button" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={isLoadingProducts || currentPage >= totalPages}>다음</button>
                    </div>
                    <div className="product_option_add">
                        <button type="button" className="product_option_add_btn" onClick={addLinkedProducts} disabled={selectedProductIds.length === 0}>선택 상품 연결</button>
                    </div>
                </section>
            )}

            <section className="product_option_ins_group">
                <div className="product_option_ins_title">
                    <p>추가된 옵션 ({options.length})</p>
                </div>
                {options.length === 0 ? (<p className="product_option_empty">아직 등록한 옵션이 없습니다.</p>
                    ) : (
                    <ul className="product_option_list">
                        {options.map((option) => (
                            <li key={option.id}>
                                <span className="product_option_badge">
                                    {option.type === 'DIRECT' ? '직접 SKU' : '상품 연결'}
                                </span>
                                <strong>{option.optionName}</strong>
                                {option.type === 'DIRECT' ? (
                                    <span>
                                        재고 {option.stockQty}개 · 추가금 {option.priceDelta.toLocaleString('ko-KR')}원
                                        {option.skuCode && ` · SKU ${option.skuCode}`}
                                        {option.isDefault && ' · 기본 옵션'}
                                    </span>
                                ) : (
                                    <span>
                                        상품번호 {option.linkedProductId} · 연결 상품 재고 사용
                                    </span>
                                )}
                                <button type="button" onClick={() => removeOption(option.id)}>
                                    삭제
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <div className="product_option_save">
                <button type="button" className="product_option_cancel_btn" onClick={onClose}>취소</button>
                <button type="button" className="product_option_save_btn" onClick={() => onSave(options)}>옵션 적용</button>
            </div>
        </div>
        </div>
    );
}

export default AdminProductOption;
