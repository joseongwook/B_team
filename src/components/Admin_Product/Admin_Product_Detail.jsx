import React from 'react';
import ComboBox from "../Common/ComboBox";
import { Link } from 'react-router';
import '../styles/admin_product_detail.scss'
import img from '../images/product_list/productlist_family_01.jpg'

function AdminProductDetail(props) {
    return (
        <>
            <div className="admin_product_detail_title">
                <div className="admin_product_detail_title_left">
                    <h2>상품상세정보</h2>
                    <p>상품정보&middot;가격&middot;재고&middot;노출&middot;관리 이력을 한 화면에서 확인하고 변경합니다.</p>
                </div>
                <div className="admin_product_detail_title_right">
                    <input type="button" value="목록으로" className="list_btn"/>
                    <input type="button" value="상태변경" className="status_update_btn"/>
                    <input type="button" value="상품정보수정" className="product_update_btn"/>
                </div>
            </div>
            <div className="admin_product_detail_priview">
                <div className="admin_product_detail_priview_base">
                    <div className="admin_product_detail_priview_base_img">
                        <img src={img} alt={"image"}/>
                    </div>
                    <div className="admin_product_detail_priview_base_text">
                        <ul>
                            <li><p className="priview_brand">브랜드</p></li>
                            <li><p className="priview_name">상품명</p></li>
                            <li><p className="priview_info">상품번호&middot;카테고리1 / 카테고리2 / 카테고리3</p></li>
                            <li><p className="priview_status"><span className="radius gr">판매중</span> <span className="radius wh">노출</span></p></li>
                            <li><p className="sale_price">실제판매가</p></li>
                            <li><p className="price_info">정가: 정가, 할인율: 할인율%</p></li>
                        </ul>
                    </div>
                </div>
                <div className="admin_product_detail_priview_info">
                    <div className="admin_product_detail_priview_info_title">
                        <h3>운영현황</h3>
                    </div>
                    <div className="admin_product_detail_priview_info_item">
                        <ul>
                            <li><p>재고수량</p><span>1000개</span></li>
                            <li><p>판매상태</p><span>판매중</span></li>
                            <li><p>고객노출</p><span>노출</span></li>
                            <li><p>누적판매</p><span>100건</span></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="admin_product_detail_contents1">
                <div className="contents_base"></div>
                <div className="contents_status"></div>
            </div>
            <div className="admin_product_detail_contents2">
                <div className="contents_info"></div>
                <div className="contents_history"></div>
            </div>
        </>
    );
}

export default AdminProductDetail;
