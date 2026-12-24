// [역할] 주문과 재고 현황을 요약합니다.
// [흐름] 서버가 보낸 상태 번호로 건수를 찾고 해당 항목이 없으면 0으로 표시합니다.

import React,{useState,useEffect} from 'react';
import { Link } from 'react-router';
import "../styles/admin_dashboard.scss";
import img from "../images/main/main_slide_img01.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faAngleRight} from '@fortawesome/free-solid-svg-icons';
import apiClient from '../../apiClient';

function AdminDashBoard() {
    const [failed, setFailed] = useState(false);
    const [lowStock, setLowStock] = useState([]);
    const [orderCount, setOrderCount] = useState([]);
    const [hiddenCount, setHiddenCount] = useState([]);
    const [productCount, setProductCount] = useState(0);

    const getStatusCount = statusId => (
        Number(orderCount.find(item => Number(item.p_status) === statusId)?.count) || 0
    );

    useEffect(() => {
        apiClient.get('/api/adminDashBoard/getData')
            .then(res => {
                setLowStock(res.data.lowStock);
                setProductCount(res.data.productCount);
                setHiddenCount(res.data.hiddenCount);
                setOrderCount(res.data.orderCount);
            })
            .catch(() => setFailed(true));
    }, []);

    if (failed) return <p role="alert">관리자 통계를 불러오지 못했습니다.</p>;

    return (
        <>
            <div className="admin_board_title admin_page_title">
                <h2 className="admin_page_heading">관리자홈</h2>
                <p>오늘 처리할 업무와 상품 운영 상태를 한눈에 확인합니다.</p>
            </div>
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
                                <span className="admin_board_content_right">{getStatusCount(3)}건</span>
                            </li>
                            <li>
                                <span className="admin_board_content_left">재고 부족 상품 관리</span>
                                <span className="admin_board_content_right">{lowStock?.length ?? 0}건</span>
                            </li>
                            <li>
                                <span className="admin_board_content_left">작성중 상품 확인</span>
                                <span className="admin_board_content_right">{getStatusCount(1)}건</span>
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
                            <p className="admin_board_status_count">{productCount[0]?.count ?? 0}개</p>
                        </li>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square green"/><span className="admin_board_status_text">판매중</span>
                            </div>
                            <p className="admin_board_status_count">{getStatusCount(2)}개</p>
                        </li>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square red"/><span className="admin_board_status_text">품절</span>
                            </div>
                            <p className="admin_board_status_count">{getStatusCount(3)}개</p>
                        </li>
                        <li>
                            <div className="admin_board_status_title">
                                <span className="admin_board_status_square yellow"/><span className="admin_board_status_text">판매중지</span>
                            </div>
                            <p className="admin_board_status_count">{getStatusCount(4)}개</p>
                        </li>
                    </ul>
                </div>
                <div className="admin_board_content_bottom">
                    <div className="admin_board_content_management">
                        <h3>상품 상태별 빠른 관리</h3>
                        <p>상태를 선택하면 해당 상품 목록으로 이동합니다.</p>
                        <ul>
                            <li>
                                <p className="admin_board_content_management_status">판매중</p>
                                <span className="admin_board_content_management_count">{getStatusCount(2)}개</span>
                                <Link className="admin_board_management_link" to="/admin/product-list">목록보기</Link>
                            </li>
                            <li>
                                <p className="admin_board_content_management_status">품절</p>
                                <span className="admin_board_content_management_count">{getStatusCount(3)}개</span>
                                <Link className="admin_board_management_link" to="/admin/product-list">목록보기</Link>
                            </li>
                            <li><p className="admin_board_content_management_status">재고부족</p>
                                <span className="admin_board_content_management_count">{lowStock?.length ?? 0}개</span>
                                <Link className="admin_board_management_link" to="/admin/product-list">목록보기</Link>
                            </li>
                            <li>
                                <p className="admin_board_content_management_status">숨김</p>
                                <span className="admin_board_content_management_count">{hiddenCount[0]?.count}개</span>
                                <Link className="admin_board_management_link" to="/admin/product-list">목록보기</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="admin_board_content_quick_nav">
                        <h3>바로가기</h3>
                        <p>자주 사용하는 관리자 업무</p>
                        <ul>
                            <li><Link className="admin_board_quick_link" to="/admin/product-regist"><div className="text_box"><p className="admin_board_content_quick_nav_text">상품등록</p><span>상품 정보와 이미지를 등록합니다</span></div><FontAwesomeIcon icon={faAngleRight} /></Link></li>
                            <li><Link className="admin_board_quick_link" to="/admin/product-list"><div className="text_box"><p className="admin_board_content_quick_nav_text">상품목록</p><span>판매 상태를 확인하고 수정합니다</span></div><FontAwesomeIcon icon={faAngleRight} /></Link></li>
                            <li><Link className="admin_board_quick_link" to="/admin/member-list"><div className="text_box"><p className="admin_board_content_quick_nav_text">회원관리</p><span>회원 정보와 상태를 확인합니다</span></div><FontAwesomeIcon icon={faAngleRight} /></Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminDashBoard;