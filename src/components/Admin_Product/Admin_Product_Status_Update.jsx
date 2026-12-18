import React from 'react';
import '../styles/admin_product_list.scss';

function AdminProductStatusUpdate({products, onClose}) {
    return (
        <div className="product_status_update">
            <div className="product_status_update_title">
                <h2>상품 판매&middot;노출 상태 변경</h2>
                <p>선택된 상품의 상태와 고객 노출 여부를 변경 합니다.</p>
            </div>
            <div className="product_status_update_content">
                <div className="product_status_update_list">
                    <h3>선택 상품</h3>
                    <ul>
                        {products.map((product) => (
                            <li key={product.p_id}>
                                <span>{product.p_name} (상품번호: {product.p_id})</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="product_status_update_form">
                    <div className="product_status_update_form_group">
                        <h3>변경상태</h3>
                        <p>변경할 판매 상태를 선택하세요.</p>
                        <ul>
                            <li>
                                <input type="radio" name="sale" id="sale_1" checked/>
                                <label htmlFor="sale_1" className="radio_btn">변경 안함</label>
                            </li>
                            <li>
                                <input type="radio" name="sale" id="sale_2" />
                                <label htmlFor="sale_2" className="radio_btn">판매중</label>
                            </li>
                            <li>
                                <input type="radio" name="sale" id="sale_3" />
                                <label htmlFor="sale_3" className="radio_btn">판매중지</label>
                            </li>
                        </ul>
                    </div>
                    <div className="product_status_update_form_group">
                        <h3>변경 고객 노출</h3>
                        <p>변경할 고객 노출 상태를 선택하세요.</p>
                        <ul>
                            <li>
                                <input type="radio" name="exposure" id="exposure_1" checked/>
                                <label htmlFor="exposure_1" className="radio_btn">변경 안함</label>
                            </li>
                            <li>
                                <input type="radio" name="exposure" id="exposure_2" />
                                <label htmlFor="exposure_2" className="radio_btn">노출</label>
                            </li>
                            <li>
                                <input type="radio" name="exposure" id="exposure_3" />
                                <label htmlFor="exposure_3" className="radio_btn">숨김</label>
                            </li>
                        </ul>
                    </div>
                    <div className="product_status_update_form_group">
                        <h3>변경사유</h3>
                        <textarea name="reason" id="reason" cols="30" rows="5" placeholder="예) 판매중지, 품절처리, 임시노출중단 등"></textarea>
                    </div>
                </div>
            </div>
            <div className="product_status_update_info">
                <span>상태 변경 시 상품 운영 이력에 기록되고 고객 화면에 반영됩니다.</span>
            </div>
            <div className="product_status_update_footer">
                <button type="button" className="btn btn_cancel" onClick={onClose}>취소</button><button type="button" className="btn btn_save">변경 적용</button>
            </div>
        </div>
    );
}

export default AdminProductStatusUpdate;