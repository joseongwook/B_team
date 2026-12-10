import React from 'react';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faSearch} from "@fortawesome/free-solid-svg-icons";

function AdminProductOption() {
    return (
        <div className="product_option">
            <div className="product_option_title">
                <h2>옵션</h2>
                <p>등록하려는 옵션을 추가해 주세요.</p>
            </div>
            <div className="product_option_search">
                <div className="product_option_search_title">상품권 / 상품번호 <span className="required">*</span></div>
                <div className="product_option_search_input">
                    <input type="text"/>
                    <FontAwesomeIcon icon={faSearch} className="product_option_search_icon"/>
                </div>
            </div>
            <div className="product_option_item">
                <div className="product_option_item_group">

                </div>
            </div>
            <div className="product_option_list">
            <h3>선택 상품</h3>
            <ul>
            <li><span>상품</span></li>
            <li><span>상품</span></li>
            <li><span>상품</span></li>
            </ul>
            </div>
            <div className="product_status_update_form">
            <div className="product_status_update_form_group">
            <h3>변경상태</h3>
            <p>변경할 판매 상태를 선택하세요.</p>
            <ul>
            <li>
            <input type="radio" name="sale" id="sale_1" />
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
            <input type="radio" name="exposure" id="exposure_1" />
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
            <div className="product_status_update_info">
            <span>상태 변경 시 상품 운영 이력에 기록되고 고객 화면에 반영됩니다.</span>
            </div>
            <div className="product_status_update_footer">

</div>
</div>
);
}

export default AdminProductOption;