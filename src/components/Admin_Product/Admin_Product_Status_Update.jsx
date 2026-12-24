// [역할] 선택한 상품의 상태 변경 내용을 입력받습니다.
// [흐름] 대상 상품과 바꿀 내용을 확인한 뒤 부모 화면의 저장 함수를 호출합니다.

import React, { useState } from 'react';
import '../styles/admin_product_list.scss';

function AdminProductStatusUpdate({ products, onClose, onSave }) {
    const [statusCode, setStatusCode] = useState('');
    const [viewYn, setViewYn] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async () => {
        if (!statusCode && !viewYn) {
            setErrorMessage('변경할 판매 상태 또는 고객 노출 상태를 선택해 주세요.');
            return;
        }

        setIsSaving(true);
        setErrorMessage('');
        try {
            await onSave({
                statusCode: statusCode || undefined,
                viewYn: viewYn || undefined,
            });
        } catch (error) {
            setErrorMessage(error.response?.data?.message || '상품 상태를 변경하지 못했습니다.');
        } finally {
            setIsSaving(false);
        }
    };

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
                                <input type="radio" name="sale" id="sale_1" checked={statusCode === ''} onChange={() => setStatusCode('')} />
                                <label htmlFor="sale_1" className="radio_btn">변경 안함</label>
                            </li>
                            <li>
                                <input type="radio" name="sale" id="sale_2" checked={statusCode === 'ON_SALE'} onChange={() => setStatusCode('ON_SALE')} />
                                <label htmlFor="sale_2" className="radio_btn">판매중</label>
                            </li>
                            <li>
                                <input type="radio" name="sale" id="sale_3" checked={statusCode === 'SUSPENDED'} onChange={() => setStatusCode('SUSPENDED')} />
                                <label htmlFor="sale_3" className="radio_btn">판매중지</label>
                            </li>
                            <li>
                                <input type="radio" name="sale" id="sale_4" checked={statusCode === 'SOLD_OUT'} onChange={() => setStatusCode('SOLD_OUT')} />
                                <label htmlFor="sale_4" className="radio_btn">품절</label>
                            </li>
                        </ul>
                    </div>
                    <div className="product_status_update_form_group">
                        <h3>변경 고객 노출</h3>
                        <p>변경할 고객 노출 상태를 선택하세요.</p>
                        <ul>
                            <li>
                                <input type="radio" name="exposure" id="exposure_1" checked={viewYn === ''} onChange={() => setViewYn('')} />
                                <label htmlFor="exposure_1" className="radio_btn">변경 안함</label>
                            </li>
                            <li>
                                <input type="radio" name="exposure" id="exposure_2" checked={viewYn === 'Y'} onChange={() => setViewYn('Y')} />
                                <label htmlFor="exposure_2" className="radio_btn">노출</label>
                            </li>
                            <li>
                                <input type="radio" name="exposure" id="exposure_3" checked={viewYn === 'N'} onChange={() => setViewYn('N')} />
                                <label htmlFor="exposure_3" className="radio_btn">숨김</label>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="product_status_update_info">
                <span>변경 내용은 저장 즉시 상품 목록과 고객 화면에 반영됩니다.</span>
            </div>
            <div className="product_status_update_footer">
                {errorMessage && <p role="alert">{errorMessage}</p>}
                <button type="button" className="btn btn_cancel" onClick={onClose} disabled={isSaving}>취소</button>
                <button type="button" className="btn btn_save" onClick={handleSubmit} disabled={isSaving}>{isSaving ? '저장 중...' : '변경 적용'}</button>
            </div>
        </div>
    );
}

export default AdminProductStatusUpdate;