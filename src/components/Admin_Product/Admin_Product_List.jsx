import React, {useEffect, useState} from 'react';
import '../styles/admin_product_list.scss';
import AdminProductStatusUpdate from './Admin_Product_Status_Update';
import ComboBox from "../Common/ComboBox";
import apiClient from "../../apiClient";
import { useNavigate } from "react-router";

function AdminProductList(props) {
    const navigate = useNavigate();
    const searchSortOptions = [
        { value: "regist_desc", label: "최근상품순" },
        { value: "name_asc", label: "상품명 오름차순" },
        { value: "name_desc", label: "상품명 내림차순" },
        { value: "price_asc", label: "낮은 가격 순" },
        { value: "price_desc", label: "높은 가격 순" },
    ];

    const [adminupdate, setAdminupdate] = useState(false);
    const [modalProducts, setModalProducts] = useState([]);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [productCount, setProductCount] = useState({});
    const [normalCount, setNormalCount] = useState({});
    const [hiddenCount, setHiddenCount] = useState({});
    const [lowStock, setLowStock] = useState({});
    const [listData, setListData] = useState([])
    const [selectedProductIds, setSelectedProductIds] = useState([]);
    const [isDeletingProducts, setIsDeletingProducts] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageNumberLimit = 10;
    const pageNumberStart = Math.floor((currentPage - 1) / pageNumberLimit) * pageNumberLimit + 1;
    const pageNumberEnd = Math.min(pageNumberStart + pageNumberLimit - 1, totalPages);
    const visiblePages = Array.from(
        { length: Math.max(0, pageNumberEnd - pageNumberStart + 1) },
        (_, index) => pageNumberStart + index
    );
    const productStatuses = ["2", "3", "4"];
    const [form, setForm] = useState({
        product_status: [],
        category: "",
        price_min: "",
        price_max: "",
        search_text: "",
        search_sort: "regist_desc",
    });
    const [appliedFilters, setAppliedFilters] = useState({});

    const getListParams = (filters, page) => ({
        page,
        category: filters.category || undefined,
        price_min: filters.price_min || undefined,
        price_max: filters.price_max || undefined,
        search_text: filters.search_text || undefined,
        status: filters.product_status?.join(',') || undefined,
    });

    useEffect(() => {
        apiClient.get('/api/adminProduct/getData')
            .then(res => {
                setProductCount(res.data.productCount);
                setNormalCount(res.data.normalCount);
                setHiddenCount(res.data.hiddenCount);
                setLowStock(res.data.lowStock);
                setCategoryOptions(
                    [
                        { value: "", label: "전체" },
                        ...res.data.category.map(({ category_id, category_name }) => ({
                            value: category_id,
                            label: category_name,
                        })),
                    ]
                );
            })
            .catch(err => console.log(err));
    }, []);

    useEffect(() => {
        apiClient.get('/api/adminProduct/searchList', {
            params: getListParams(appliedFilters, currentPage),
        })
            .then((res) => {
                console.log(res.data);
                setListData(res.data.ListData);
                setTotalPages(res.data.pagination.totalPage);
                setSelectedProductIds([]);
            })
            .catch((err) => console.log(err));
    }, [currentPage, appliedFilters]);
    const handleCheckBox = (e) => {
        const { value, checked } = e.target;
        setForm((currentForm) => {
            if (value === "all") {
                return {...currentForm,product_status: checked ? productStatuses : [],};
            }
            const statuses = checked? [...currentForm.product_status, value]: currentForm.product_status.filter((status) => status !== value);
            return {...currentForm,product_status: statuses,};
        });
    }

    const handleFilterInputChange = (e) => {
        const { name, value } = e.target;
        setForm((currentForm) => ({...currentForm,[name]: value,}));};

    const handleFilterReset = () => {
        setForm((currentForm) => ({
            ...currentForm,
            product_status: [],
            category: "",
            price_min: "",
            price_max: "",
        }));
    };

    const handleSelectAllProducts = (e) => {
        setSelectedProductIds(e.target.checked ? listData.map((item) => item.p_id) : []);
    };

    const handleProductSelection = (e, productId) => {
        setSelectedProductIds((currentIds) => e.target.checked? [...currentIds, productId]: currentIds.filter((id) => id !== productId));
    };

    const handlePopup = (product) => {
        return () => {
            setModalProducts([product]);
            setAdminupdate(true);
        }
    }

    const handleProductDetail = (productId) => {
        navigate(`/admin/product-detail/${productId}`);
    };

    const handleBulkStatusUpdate = async (changes) => {
        const productIds = modalProducts.map((product) => product.p_id);
        if (productIds.length === 0) {
            throw new Error('변경할 상품을 선택해 주세요.');
        }
        const response = await apiClient.put('/api/adminProduct/bulkStatusUpdate', {
            productIds,
            ...changes,
        });

        setAdminupdate(false);
        setModalProducts([]);
        setSelectedProductIds([]);

        try {
            const [listResponse, countResponse] = await Promise.all([
                apiClient.get('/api/adminProduct/searchList', {
                    params: getListParams(appliedFilters, currentPage),
                }),
                apiClient.get('/api/adminProduct/getData'),
            ]);
            setListData(listResponse.data.ListData);
            setTotalPages(listResponse.data.pagination.totalPage);
            setProductCount(countResponse.data.productCount);
            setNormalCount(countResponse.data.normalCount);
            setHiddenCount(countResponse.data.hiddenCount);
            setLowStock(countResponse.data.lowStock);
        } catch (error) {
            console.error('상품 상태 변경 후 목록 갱신 실패', error);
            window.alert('상태는 변경됐지만 목록을 갱신하지 못했습니다. 새로고침해 주세요.');
        }

        return response;
    };

    const openBulkStatusUpdate = () => {
        const products = listData.filter((item) => selectedProductIds.includes(item.p_id));
        if (products.length === 0) {
            return;
        }
        setModalProducts(products);
        setAdminupdate(true);
    };

    const handleDeleteSelectedProducts = async () => {
        if (selectedProductIds.length === 0) {
            return;
        }

        const productIdsToDelete = [...selectedProductIds];
        const confirmed = window.confirm(
            `선택한 ${productIdsToDelete.length}개 상품을 삭제하시겠습니까?`
        );
        if (!confirmed) {
            return;
        }

        let failedCount = 0;
        setIsDeletingProducts(true);
        try {
            for (const productId of productIdsToDelete) {
                try {
                    await apiClient.delete('/api/adminProduct/deleteData', {
                        data: { p_id: productId },
                    });
                } catch (error) {
                    failedCount += 1;
                    console.error(`상품 삭제 실패 (상품번호: ${productId})`, error);
                }
            }

            const [listResponse, countResponse] = await Promise.all([
                apiClient.get('/api/adminProduct/searchList', {
                    params: getListParams(appliedFilters, currentPage),
                }),
                apiClient.get('/api/adminProduct/getData'),
            ]);

            const refreshedTotalPages = Math.max(1, listResponse.data.pagination.totalPage);
            setTotalPages(refreshedTotalPages);
            setProductCount(countResponse.data.productCount);
            setNormalCount(countResponse.data.normalCount);
            setHiddenCount(countResponse.data.hiddenCount);
            setLowStock(countResponse.data.lowStock);
            setSelectedProductIds([]);

            if (currentPage > refreshedTotalPages) {
                setCurrentPage(refreshedTotalPages);
            } else {
                setListData(listResponse.data.ListData);
            }

            if (failedCount > 0) {
                window.alert(`${failedCount}개 상품 삭제에 실패했습니다.`);
            }
        } catch (error) {
            console.error('상품 목록 갱신 실패', error);
            window.alert('상품 삭제 후 목록을 갱신하지 못했습니다. 새로고침 후 확인해주세요.');
        } finally {
            setIsDeletingProducts(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setAppliedFilters({
            ...form,
            search_text: form.search_text.trim(),
        });
        setCurrentPage(1);
    }
    return (
        <>
            {adminupdate && modalProducts.length > 0 && (
                <AdminProductStatusUpdate
                    products={modalProducts}
                    onClose={() => setAdminupdate(false)}
                    onSave={handleBulkStatusUpdate}
                />
            )}
            <div className="admin_product_list_title admin_page_title">
                <div className="admin_product_list_title_left">
                    <h2 className="admin_page_heading">상품목록</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_list_title_right">
                    <input type="button" value="상품등록" className="admin_product_list_title_btn" onClick={() => navigate('/admin/product-regist')}/>
                </div>
            </div>
            <div className="admin_product_status">
                <ul>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square gray"/><span className="admin_product_status_item">전체상품</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{productCount[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square green"/><span className="admin_product_status_item">정상</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{normalCount[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square yellow"/><span className="admin_product_status_item">재고부족</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{lowStock[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square red"/><span className="admin_product_status_item">품절&middot;숨김</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{hiddenCount[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                </ul>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="admin_product_list">
                    <div className="admin_product_list_filter">
                        <div className="admin_product_list_filter_title">
                            <h3>상품필터</h3>
                            <button type="button" onClick={handleFilterReset}>초기화</button>
                        </div>
                        <div className="admin_product_list_filter_content">
                            <ul>
                                <li className="admin_product_list_filter_content_li">
                                    <h4>상품상태</h4>
                                    <ul className="admin_product_list_filter_content_li_ul">
                                        <li>
                                            <input type="checkbox" id="all" value="all" checked={productStatuses.every((status) => form.product_status.includes(status))} onChange={handleCheckBox}/>
                                            <label htmlFor="all">전체 상태</label>
                                        </li>
                                        <li>
                                            <input type="checkbox" id="normal" name="product_status" value="2" checked={form.product_status.includes("2")} onChange={handleCheckBox}/>
                                            <label htmlFor="normal">정상</label>
                                        </li>
                                        <li>
                                            <input type="checkbox" id="low_stock" name="product_status" value="3" checked={form.product_status.includes("3")} onChange={handleCheckBox}/>
                                            <label htmlFor="low_stock">재고부족</label>
                                        </li>
                                        <li>
                                            <input type="checkbox" id="out_of_stock" name="product_status" value="4" checked={form.product_status.includes("4")} onChange={handleCheckBox}/>
                                            <label htmlFor="out_of_stock">품절&middot;숨김</label>
                                        </li>
                                    </ul>
                                </li>
                                <li className="admin_product_list_filter_content_li">
                                    <h4>카테고리</h4>
                                    <ComboBox label="카테고리 선택" name="category" options={categoryOptions} value={form.category} onChange={(value) => setForm((currentForm) => ({ ...currentForm, category: value }))} width="200px"/>
                                </li>
                                <li className="admin_product_list_filter_content_li">
                                    <div className="price_title"><h4>가격범위</h4></div>
                                    <div className="price_content">
                                        <input type="text" id="price_min" name="price_min" value={form.price_min} onChange={handleFilterInputChange} placeholder="최소가격"/>
                                        <input type="text" id="price_max" name="price_max" value={form.price_max} onChange={handleFilterInputChange} placeholder="최대가격"/>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="admin_product_list_filter_button">
                            <button type="button" onClick={handleFilterReset}>초기화</button>
                            <button type="submit">필터 적용</button>
                        </div>
                    </div>
                    <div className="admin_product_list_items">
                        <div className="admin_product_list_items_title">
                            <h3>상품목록</h3>
                        </div>
                        <div className="admin_product_list_items_search">
                            <input type="text" name="search_text" value={form.search_text} onChange={handleFilterInputChange} placeholder="상품명, 상품번호, 카테고리명으로 검색"/>
                            <ComboBox label="정렬 기준 선택" name="search_sort" options={searchSortOptions} value={form.search_sort} onChange={(value) => setForm((currentForm) => ({ ...currentForm, search_sort: value }))} width="200px" />
                            <button type="submit">검색</button>
                        </div>
                        <div className="admin_product_list_items_buttons">
                            <div>
                                <span className="admin_square"/>{selectedProductIds.length}건 선택됨
                            </div>
                            <div>
                                <button type="button" onClick={openBulkStatusUpdate} disabled={selectedProductIds.length === 0}>일괄 상태 변경</button>
                                <button type="button" onClick={handleDeleteSelectedProducts} disabled={selectedProductIds.length === 0 || isDeletingProducts}>선택 상품 삭제</button>
                            </div>
                        </div>
                        <div className="admin_product_list_items_table">
                            <table>
                                <caption>상품 목록</caption>
                                <colgroup>
                                    <col style={{ width: '5%' }} />
                                    <col style={{ width: '20%' }} />
                                    <col style={{ width: '30%' }} />
                                    <col style={{ width: '10%' }} />
                                    <col style={{ width: '10%' }} />
                                    <col style={{ width: '10%' }} />
                                    <col style={{ width: '15%' }} />
                                </colgroup>
                                <thead>
                                    <tr>
                                        <th>
                                            <input type="checkbox" checked={listData.length > 0 && listData.every((item) => selectedProductIds.includes(item.p_id))} onChange={handleSelectAllProducts}/>
                                        </th>
                                        <td>상품/상품번호</td>
                                        <td>카테고리</td>
                                        <td>판매가</td>
                                        <td>재고</td>
                                        <td>현재상태</td>
                                        <td>관리</td>
                                    </tr>
                                </thead>
                                <tbody>
                                {listData.map((item, index) => (
                                    <tr key={index}>
                                        <th>
                                            <input type="checkbox" checked={selectedProductIds.includes(item.p_id)} onChange={(e) => handleProductSelection(e, item.p_id)}/>
                                        </th>
                                        <td className="product_title">
                                            <div className="admin_product_list_items_table_img">
                                                <img src={item.image} alt="상품 이미지"/>
                                            </div>
                                            <div className="admin_product_list_items_table_info">
                                                <button type="button" className="admin_product_name_button" onClick={() => handleProductDetail(item.p_id)}>
                                                    {item.p_name}
                                                </button>
                                                <span>{item.brand_name}</span>
                                            </div>
                                        </td>
                                        <td>{item.high_category_name} / {item.category_name}</td>
                                        <td>{item.price}</td>
                                        <td>{item.qty}</td>
                                        <td>{item.status}</td>
                                        <td><button type="button" onClick={handlePopup(item)}>관리</button></td>
                                    </tr>
                                ))}
                                {Array.from({ length: Math.max(0, 5 - listData.length) },(_, index) => (<tr key={`empty-${index}`} aria-hidden="true"><th /><td /><td /><td /><td /><td /><td /></tr>))}
                                </tbody>
                            </table>
                            <div className="admin_product_list_items_table_bottom">
                                <div className="admin_product_list_items_table_bottom_left">
                                    <span>총 {productCount[0]?.count ?? 0}개 상품</span>
                                </div>
                                <div className="admin_product_list_items_table_bottom_right">
                                    <ul>
                                        <li>
                                            <button type="button" onClick={() => setCurrentPage((page) => page - 1)} disabled={currentPage === 1}>이전</button>
                                        </li>
                                        {visiblePages.map((page) => (
                                            <li key={page}>
                                                <button type="button" onClick={() => setCurrentPage(page)} disabled={currentPage === page} aria-current={currentPage === page ? "page" : undefined}>{page}</button>
                                            </li>
                                        ))}
                                        <li>
                                            <button type="button" onClick={() => setCurrentPage((page) => page + 1)} disabled={currentPage >= totalPages}>다음</button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}

export default AdminProductList;