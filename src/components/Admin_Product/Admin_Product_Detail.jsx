// [역할] 관리자가 선택한 상품의 상세 정보를 보여 줍니다.
// [흐름] 상품 번호를 이용해 조회한 정보를 항목별로 나누어 표시합니다.

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import '../styles/admin_product_detail.scss'
import apiClient from '../../apiClient';
import imgFallback from '../images/product_list/productlist_family_01.jpg'
import AdminProductStatusUpdate from './Admin_Product_Status_Update';

function AdminProductDetail(props) {
    const { p_id } = useParams();
    const navigate = useNavigate();
    const [detail, setDetail] = useState(null);
    const [loadError, setLoadError] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

    const handleStatusSave = async (changes) => {
        await apiClient.put('/api/adminProduct/bulkStatusUpdate', {
            productIds: [detail.product.p_id],
            ...changes,
        });

        setIsStatusModalOpen(false);
        try {
            const response = await apiClient.get(`/api/adminProduct/detail/${p_id}`);
            setDetail(response.data);
        } catch (error) {
            console.error('상품 상태 변경 후 상세 정보 갱신 실패', error);
            window.alert('상태는 변경됐지만 상세 정보를 갱신하지 못했습니다. 새로고침해 주세요.');
        }
    };

    useEffect(() => {
        if (!p_id) {
            setLoadError("상품번호가 없습니다.");
            setIsLoading(false);
            return;
        }

        apiClient.get(`/api/adminProduct/detail/${p_id}`)
            .then((response) => setDetail(response.data))
            .catch((error) => setLoadError(error.response?.data?.message || "상품 상세 정보를 불러오지 못했습니다."))
            .finally(() => setIsLoading(false));
    }, [p_id]);

    if (isLoading) return <div className="admin_product_detail_loading">상품 상세 정보를 불러오는 중입니다.</div>;
    if (loadError) return <div className="admin_product_detail_loading">{loadError}</div>;
    if (!detail) return null;

    const product = detail.product;
    const thumbImage = detail.images.find((image) => image.image_type === 'THUMB')?.image_url || imgFallback;
    const mainImage = detail.images.find((image) => image.image_type === 'MAIN')?.image_url
        || detail.images.find((image) => image.image_type === 'DETAIL')?.image_url
        || thumbImage;
    const activeDiscount = detail.discounts.find((discount) => discount.active_yn === 'Y');
    const discountRate = activeDiscount && product.p_original_price
        ? Math.round((1 - activeDiscount.discount_price / product.p_original_price) * 100)
        : 0;
    const categoryPath = [product.root_category_name, product.middle_category_name, product.category_name]
        .filter(Boolean)
        .join(' / ');

    return (
        <>
            {isStatusModalOpen && (
                <AdminProductStatusUpdate
                    products={[product]}
                    onClose={() => setIsStatusModalOpen(false)}
                    onSave={handleStatusSave}
                />
            )}
            <div className="admin_product_detail_title admin_page_title">
                <div className="admin_product_detail_title_left">
                    <h2 className="admin_page_heading">상품상세정보</h2>
                    <p>상품정보&middot;가격&middot;재고&middot;노출&middot;관리 이력을 한 화면에서 확인하고 변경합니다.</p>
                </div>
                <div className="admin_product_detail_title_right">
                    <input type="button" value="목록으로" className="list_btn" onClick={() => navigate('/admin/product-list')}/>
                    <input type="button" value="상태변경" className="status_update_btn" onClick={() => setIsStatusModalOpen(true)}/>
                    <input type="button" value="상품정보수정" className="product_update_btn" onClick={() => navigate(`/admin/product-regist/${p_id}`)}/>
                </div>
            </div>
            <div className="admin_product_detail_priview">
                <div className="admin_product_detail_priview_base">
                    <div className="admin_product_detail_priview_base_img">
                        <img src={thumbImage} alt={product.p_name || "상품 이미지"} />
                    </div>
                    <div className="admin_product_detail_priview_base_text">
                        <ul>
                            <li><p className="priview_brand">{product.brand_name || "브랜드 없음"}</p></li>
                            <li><p className="priview_name">{product.p_name || "-"}</p></li>
                            <li><p className="priview_info">{product.p_code} &middot; {categoryPath || "-"}</p></li>
                            <li><p className="priview_status"><span className="radius gr">{product.status_name || "-"}</span> <span className="radius wh">{product.p_view_yn === 'Y' ? '노출' : '숨김'}</span></p></li>
                            <li><p className="sale_price">{Number(activeDiscount?.discount_price ?? product.p_price ?? 0).toLocaleString('ko-KR')}원</p></li>
                            <li><p className="price_info">정가: {Number(product.p_original_price ?? 0).toLocaleString('ko-KR')}원, 할인율: {discountRate}%</p></li>
                        </ul>
                    </div>
                </div>
                <div className="admin_product_detail_priview_info">
                    <div className="admin_product_detail_priview_info_title">
                        <h3>운영현황</h3>
                    </div>
                    <div className="admin_product_detail_priview_info_item">
                        <ul>
                            <li><p>재고수량</p><span>{Number(product.stock_qty || 0).toLocaleString('ko-KR')}개</span></li>
                            <li><p>판매상태</p><span>{product.status_name || "-"}</span></li>
                            <li><p>고객노출</p><span>{product.p_view_yn === 'Y' ? '노출' : '숨김'}</span></li>
                            <li><p>누적판매</p><span>{Number(product.sold_qty || 0).toLocaleString('ko-KR')}건</span></li>
                            <li><p>리뷰 평점</p><span>{Number(product.average_rating || 0).toFixed(1)}점 ({Number(product.review_count || 0).toLocaleString('ko-KR')}개)</span></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="admin_product_detail_contents1">
                <div className="contents_base">
                    <div className="admin_product_detail_contents1_base_title">
                        <h3>01 기본 &middot; 판매 정보</h3>
                    </div>
                    <div className="admin_product_detail_contents1_base_contents">
                        <dl>
                            <div className="detail_row">
                                <dt>상품번호</dt>
                                <dd>{product.p_code || "-"}</dd>
                            </div>
                            <div className="detail_row">
                                <dt>카테고리</dt>
                                <dd>{categoryPath || "-"}</dd>
                            </div>
                            <div className="detail_row">
                                <dt>정가 / 판매가</dt>
                                <dd>{Number(product.p_original_price || 0).toLocaleString('ko-KR')}원 / {Number(product.p_price || 0).toLocaleString('ko-KR')}원</dd>
                            </div>
                            <div className="detail_row">
                                <dt>브랜드 / 제조사</dt>
                                <dd>{product.brand_name || "-"} / {product.manufacturer || "-"}</dd>
                            </div>
                            <div className="detail_row">
                                <dt>재고 / 배송</dt>
                                <dd>{Number(product.stock_qty || 0).toLocaleString('ko-KR')}개 / {product.p_address || "-"}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
                <div className="contents_status">
                    <div className="admin_product_detail_contents1_base_title">
                        <h3>02 판매 &middot; 노출 상태관리</h3>
                    </div>
                    <div className="admin_product_detail_contents1_status_contents">
                        <dl>
                            <div className="detail_row">
                                <dt>판매상태</dt>
                                <dd className="radius gr">{product.status_name || "-"}</dd>
                            </div>
                            <div className="detail_row">
                                <dt>고객 노출 상태</dt>
                                <dd className="radius wh">{product.p_view_yn === 'Y' ? '노출' : '숨김'}</dd>
                            </div>
                        </dl>
                        <div className="admin_product_detail_contents1_status_btn">
                            <input type="button" value="판매중지" className="btn stop_btn"/>
                            <input type="button" value="상품숨김처리" className="btn hidden_btn"/>
                        </div>
                        <div className="warring_text">상태 변경시 변경 사유와 처리 일시가 기록됩니다.</div>
                    </div>
                </div>
            </div>
            <div className="admin_product_detail_contents2">
                <div className="contents_info">
                    <div className="admin_product_detail_contents2_info_title">
                        <h3>03 상품 이미지 &middot; 상세 &middot; 배송 정보</h3>
                    </div>
                    <div className="admin_product_detail_contents2_info_contents">
                        <div className="admin_product_detail_contents2_info_contents_img">
                            <img src={mainImage} alt={product.p_name || "상품 이미지"} />
                        </div>
                        <div className="info">
                            <div className="info_title">
                                <h4>상품 상세 설명</h4>
                            </div>
                            <ul>
                                <li>{product.brand_name || "-"}</li>
                                <li>{product.p_name || "-"} / {categoryPath || "-"}</li>
                                <li>교환/반품: {product.return_address || "-"}</li>
                                <li>상품 설명: {product.p_desc || "-"}</li>
                                <li>옵션: {detail.options.length === 0
                                    ? "등록된 옵션 없음"
                                    : detail.options.map((option) => `${option.o_name} (${option.stock_qty}개)`).join(', ')}</li>
                            </ul>
                        </div>
                    </div>
                    <div className="admin_product_notice">
                        <h4>상품정보 제공고시</h4>
                        <ul>
                            {detail.notices.length === 0
                                ? <li>등록된 고시 정보가 없습니다.</li>
                                : detail.notices.map((notice) => (
                                    <li key={notice.pi_id}>{notice.pi_name}: {notice.pi_desc}</li>
                                ))}
                        </ul>
                    </div>
                </div>
                <div className="contents_history">
                    <div className="admin_product_detail_contents2_history_title">
                        <h3>04 운영이력 &middot; 관리 작업</h3>
                    </div>
                    <div className="admin_product_detail_contents2_history_contents">
                        <ul>
                            {detail.history.length === 0
                                ? <li><div className="round"/><span>운영 이력이 없습니다.</span></li>
                                : detail.history.map((history) => (
                                    <li key={history.change_id}>
                                        <div className="round"/>
                                        <span>{history.action_type} - {history.reason || "-"} ({history.created_at || "-"})</span>
                                    </li>
                                ))}
                        </ul>
                    </div>
                    <div className="admin_product_detail_contents1_status_btn">
                        <input type="button" value="변경이력보기" className="btn history_btn"/>
                        <input type="button" value="판매&middot;노출상태 변경" className="btn status_btn"/>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminProductDetail;
