import React, { useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import ProductSelectTable from '../Common/ProductSelectTable';

const AVAILABLE_PRODUCTS = [
    {
        product_id: 100001,
        product_name: '베이직 라운드 티셔츠',
        brand_name: '무신사 스탠다드',
        thumb_image: '/images/products/product01.jpg',
        category_name: '패션 · 여성의류 · 티셔츠',
        stock: 120,
    },
    {
        product_id: 100002,
        product_name: '오버핏 옥스포드 셔츠',
        brand_name: '유니클로',
        thumb_image: '/images/products/product02.jpg',
        category_name: '패션 · 남성의류 · 셔츠',
        stock: 85,
    },
    {
        product_id: 100003,
        product_name: '데일리 와이드 팬츠',
        brand_name: '스파오',
        thumb_image: null,
        category_name: '패션 · 여성의류 · 팬츠',
        stock: 50,
    },
    {
        product_id: 100004,
        product_name: '코튼 에코백',
        brand_name: '스파오',
        thumb_image: null,
        category_name: '패션 · 잡화 · 가방',
        stock: 50,
    },
    {
        product_id: 100005,
        product_name: '데일리 양말 3족',
        brand_name: '스파오',
        thumb_image: null,
        category_name: '패션 · 잡화 · 양말',
        stock: 50,
    },
];

function AdminProductOption({ onClose, onSave, existingOptions = [] }) {
    const [optionType, setOptionType] = useState('DIRECT');
    const [options, setOptions] = useState(existingOptions);
    const [search, setSearch] = useState('');
    const [selectedProductIds, setSelectedProductIds] = useState([]);
    const [optionName, setOptionName] = useState('');
    const [skuCode, setSkuCode] = useState('');
    const [priceDelta, setPriceDelta] = useState('0');
    const [stockQty, setStockQty] = useState('');
    const [isDefault, setIsDefault] = useState(false);
    const [validationMessage, setValidationMessage] = useState('');

    const filteredProducts = useMemo(() => {
        const keyword = search.trim().toLowerCase();
        return AVAILABLE_PRODUCTS.filter((product) => (
            !keyword
            || product.product_name.toLowerCase().includes(keyword)
            || String(product.product_id).includes(keyword)
            || product.brand_name.toLowerCase().includes(keyword)
        ));
    }, [search]);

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
        const selectedProducts = AVAILABLE_PRODUCTS.filter((product) => (
            selectedProductIds.includes(product.product_id)
        ));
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
        <div className="product_option">
            <div className="product_option_title">
                <h2>상품 옵션 구성</h2>
                <p>직접 옵션 SKU를 만들거나 기존 상품을 옵션으로 연결할 수 있습니다.</p>
            </div>

            <div className="product_option_types" role="group" aria-label="옵션 유형">
                <button
                    type="button"
                    aria-pressed={optionType === 'DIRECT'}
                    className={optionType === 'DIRECT' ? 'active' : ''}
                    onClick={() => {
                        setOptionType('DIRECT');
                        setValidationMessage('');
                    }}
                >
                    직접 옵션 / 재고 SKU
                </button>
                <button
                    type="button"
                    aria-pressed={optionType === 'LINKED'}
                    className={optionType === 'LINKED' ? 'active' : ''}
                    onClick={() => {
                        setOptionType('LINKED');
                        setValidationMessage('');
                    }}
                >
                    기존 상품 연결
                </button>
            </div>

            {optionType === 'DIRECT' ? (
                <section className="product_option_direct" aria-label="직접 옵션 추가">
                    <p className="product_option_help">
                        색상·사이즈별 재고를 입력합니다. 직접 옵션의 재고는 이 옵션에 저장됩니다.
                    </p>
                    <div className="product_option_direct_fields">
                        <label>
                            옵션명
                            <input
                                type="text"
                                value={optionName}
                                onChange={(event) => setOptionName(event.target.value)}
                                placeholder="예: 검정 / M"
                            />
                        </label>
                        <label>
                            SKU 코드
                            <input
                                type="text"
                                value={skuCode}
                                onChange={(event) => setSkuCode(event.target.value)}
                                placeholder="고유한 SKU 코드"
                                required
                            />
                        </label>
                        <label>
                            추가 금액
                            <input
                                type="number"
                                min="0"
                                value={priceDelta}
                                onChange={(event) => setPriceDelta(event.target.value)}
                            />
                        </label>
                        <label>
                            재고 수량
                            <input
                                type="number"
                                min="0"
                                step="1"
                                value={stockQty}
                                onChange={(event) => setStockQty(event.target.value)}
                                placeholder="0"
                            />
                        </label>
                    </div>
                    <div className="product_option_direct_actions">
                        <label>
                            <input
                                type="checkbox"
                                checked={isDefault}
                                onChange={(event) => setIsDefault(event.target.checked)}
                            />
                            기본 옵션으로 지정
                        </label>
                        <button type="button" className="product_option_add_btn" onClick={addDirectOption}>
                            직접 옵션 추가
                        </button>
                    </div>
                    {validationMessage && <p className="product_option_error" role="alert">{validationMessage}</p>}
                </section>
            ) : (
                <section className="product_option_linked" aria-label="기존 상품 연결">
                    <p className="product_option_help">
                        연결된 상품의 가격과 재고는 해당 상품에서 관리합니다. 아래 목록은 현재 화면용 예시 데이터입니다.
                    </p>
                    <div className="product_option_search">
                        <label className="product_option_search_title" htmlFor="option-product-search">
                            상품명 / 상품번호 검색
                        </label>
                        <div className="product_option_search_input">
                            <input
                                id="option-product-search"
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="상품명 또는 상품번호를 입력하세요."
                            />
                            <FontAwesomeIcon icon={faSearch} className="product_option_search_icon" />
                        </div>
                    </div>
                    <ProductSelectTable
                        data={filteredProducts}
                        selectedIds={selectedProductIds}
                        onChange={setSelectedProductIds}
                        maxVisibleRows={3}
                        emptyMessage="검색된 상품이 없습니다."
                    />
                    <div className="product_option_add">
                        <button
                            type="button"
                            className="product_option_add_btn"
                            onClick={addLinkedProducts}
                            disabled={selectedProductIds.length === 0}
                        >
                            선택 상품 연결
                        </button>
                    </div>
                </section>
            )}

            <section className="product_option_ins_group" aria-label="추가된 옵션">
                <div className="product_option_ins_title">
                    <p>추가된 옵션 ({options.length})</p>
                </div>
                {options.length === 0 ? (
                    <p className="product_option_empty">아직 등록한 옵션이 없습니다.</p>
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
                                <button type="button" onClick={() => removeOption(option.id)} aria-label={`${option.optionName} 삭제`}>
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
    );
}

export default AdminProductOption;
