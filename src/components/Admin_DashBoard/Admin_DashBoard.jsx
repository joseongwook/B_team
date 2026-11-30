import React from 'react';
import "../styles/admin_dashboard.scss";
import img from "../images/main/main_slide_img01.jpg";
function AdminDashBoard() {
    return (
        <>
            <div className="admin_board_title">
                <h2>관리자홈</h2>
                <p>오늘 처리할 업무와 상품 운영 상태를 한눈에 확인합니다.</p>
            </div>34
            <div className="admin_board_content">
                <div className="admin_board_content_banner">
                    <div className="admin_board_content_banner_img">
                        <img src={img} alt="test" />
                    </div>
                    <div className="admin_board_content_banner_text">
                        <h3>오늘 우선 처리할 업무</h3>
                        <ul>
                            <li><span>품절 상품 확인</span><span></span></li>
                            <li>재고 부족 상품 관리</li>
                            <li>승인 상품 검토</li>
                        </ul>
                    </div>
                </div>
            </div>

        </>
    );
}

export default AdminDashBoard;