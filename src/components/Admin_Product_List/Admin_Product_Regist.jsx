import React from 'react';
import "../styles/admin_product_regist.scss";
function AdminProductRegist() {
    return (
        <>

            <section className="admin_product_regist_title">
                <div className="admin_product_regist_title_left">
                    <h2>상품등록</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_regist_title_right">
                    <input type="button" value="상품등록" className="admin_product_regist_title_btn"/>
                </div>
            </section>
            <section className="admin_product_regist_flow">
                <ul>
                    <li><span className="flow_round ch">1</span><span>상품 정보</span></li>
                    <li className="middel-line"></li>
                    <li><span className="flow_round gr">2</span><span>판매&middot;배송</span></li>
                    <li className="middel-line"></li>
                    <li><span className="flow_round gr">3</span><span>이미지&middot;상세정보</span></li>
                    <li className="middel-line"></li>
                    <li><span className="flow_round gr">4</span><span>고시&middot;등록</span></li>
                </ul>
            </section>
            <section className="admin_product_regist_content">
                <div className="admin_product_regist_content_top">
                    <div className="admin_product_regist_content_up_left"></div>
                    <div className="admin_product_regist_content_up_right"></div>
                </div>
                <div className="admin_product_regist_content_bottom"></div>
            </section>

        </>
    );
}

export default AdminProductRegist;