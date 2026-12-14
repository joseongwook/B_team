import React from 'react';
import "../styles/admin_dashboard.scss";
import img from "../images/main/main_slide_img01.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faAngleRight} from '@fortawesome/free-solid-svg-icons';
function AdminMember() {
    return (
        <>
            <section className="admin_product_regist_title">
                <div className="admin_product_regist_title_left">
                    <h2>회원 상세정보</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_regist_title_right">
                    <input type="button" value="상품등록" className="admin_product_regist_title_btn"/>
                </div>
            </section>
            <div className="admin_board_content">
                <div className="admin_board_content_banner">
                    <div className="admin_board_content_banner_img">
                        <img src={img} alt="test" />
                    </div>
                    <div className="admin_board_content_banner_text">
                        <h3>오늘 우선 처리할 업무</h3>
                        <ul>
                            <li>
                                <span className="admin_board_content_left">품절 상품 확인</span>
                                <span className="admin_board_content_right">건</span>
                            </li>
                            <li>
                                <span className="admin_board_content_left">재고 부족 상품 관리</span>
                                <span className="admin_board_content_right">건</span>
                            </li>
                            <li>
                                <span className="admin_board_content_left">승인 상품 검토</span>
                                <span className="admin_board_content_right">건</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="admin_board_content_product_status">
                    <ul>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square green"/>
                                <span className="admin_board_status_text">전체 상품</span>
                            </div>
                            <p className="admin_board_status_count">1,234개</p>
                        </li>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square yellow"/><span className="admin_board_status_text">판매중</span>
                            </div>
                            <p className="admin_board_status_count">987개</p>
                        </li>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square red"/><span className="admin_board_status_text">판매중지</span>
                            </div>
                            <p className="admin_board_status_count">247개</p>
                        </li>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square gray"/><span className="admin_board_status_text">판매거절</span>
                            </div>
                            <p className="admin_board_status_count">0개</p>
                        </li>
                    </ul>
                </div>
                <div className="admin_board_content_bottom">
                    <div className="admin_board_content_management">
                        <h3>상품 상태별 빠른 관리</h3>
                        <p>상태를 선택하면 해당 상품 목록으로 이동합니다.</p>
                        <ul>
                            <li>
                                <p className="admin_board_content_management_status">정상</p>
                                <span className="admin_board_content_management_count">1203개</span>
                                <button>목록보기</button>
                            </li>
                            <li>
                                <p className="admin_board_content_management_status">품절</p>
                                <span className="admin_board_content_management_count">247개</span>
                                <button>목록보기</button>
                            </li>
                            <li><p className="admin_board_content_management_status">재고부족</p>
                                <span className="admin_board_content_management_count">987개</span>
                                <button>목록보기</button>
                            </li>
                            <li>
                                <p className="admin_board_content_management_status">숨김</p>
                                <span className="admin_board_content_management_count">247개</span>
                                <button>목록보기</button>
                            </li>
                        </ul>
                    </div>
                    <div className="admin_board_content_quick_nav">
                        <h3>바로가기</h3>
                        <p>자주 사용하는 관리자 업무</p>
                        <ul>
                            <li><div className="text_box"><p className="admin_board_content_quick_nav_text">상품등록</p><span>회원정보/이미지입력</span></div><FontAwesomeIcon icon={faAngleRight} /></li>
                            <li><div className="text_box"><p className="admin_board_content_quick_nav_text">상품목록</p><span>판매/노출상태 변경</span></div><FontAwesomeIcon icon={faAngleRight} /></li>
                            <li><div className="text_box"><p className="admin_board_content_quick_nav_text">회원관리</p><span>회원조회/상태 변경</span></div><FontAwesomeIcon icon={faAngleRight} /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminMember;