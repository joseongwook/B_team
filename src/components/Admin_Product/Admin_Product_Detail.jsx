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
                <div className="contents_base">
                    <div className="admin_product_detail_contents1_base_title">
                        <h3>01 기본 &middot; 판매 정보</h3>
                    </div>
                    <div className="admin_product_detail_contents1_base_contents">
                        <dl>
                            <div className="detail_row">
                                <dt>상품번호</dt>
                                <dd>00001</dd>
                            </div>
                            <div className="detail_row">
                                <dt>카테고리</dt>
                                <dd>1depth &middot; 2depth &middot; 3depth</dd>
                            </div>
                            <div className="detail_row">
                                <dt>정가 / 판매가</dt>
                                <dd>TXT원 / TXT원</dd>
                            </div>
                            <div className="detail_row">
                                <dt>브랜드 / 제조사</dt>
                                <dd>루이비똥 / 돼지똥</dd>
                            </div>
                            <div className="detail_row">
                                <dt>재고 / 배송</dt>
                                <dd>2개 / 삼척시</dd>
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
                                <dd className="radius gr">판매중</dd>
                            </div>
                            <div className="detail_row">
                                <dt>고객 노출 상태</dt>
                                <dd className="radius wh">노출</dd>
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
                            <img src={img} alt={"image"}/>
                        </div>
                        <div className="info">
                            <div className="info_title">
                                <h4>상품 상세 설명</h4>
                            </div>
                            <ul>
                                <li>브랜드</li>
                                <li>상품명 / 카테고리</li>
                                <li>교환/반품</li>
                            </ul>
                        </div>
                    </div>
                    <div className="admin_product_notice">
                        <h4>상품정보 제공고시</h4>
                        <ul>
                            <li>제목:내용</li>
                            <li>제목:내용</li>
                            <li>제목:내용</li>
                        </ul>
                    </div>
                </div>
                <div className="contents_history">
                    <div className="admin_product_detail_contents2_history_title">
                        <h3>04 운영이력 &middot; 관리 작업</h3>
                    </div>
                    <div className="admin_product_detail_contents2_history_contents">
                        <ul>
                            <li><div className="round"/><span>testststst</span></li>
                            <li><div className="round"/><span>testststst</span></li>
                            <li><div className="round"/><span>testststst</span></li>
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
