import React, { useState } from 'react';
import "../styles/admin_product_regist.scss";
import Roket from '../../assets/images/orange_rocket.svg';
import Toggle from "../Common/Toggle";
import ImageUpload from "../Common/ImageUpload";
import MultiImageUpload from "../Common/MultiImageUpload";
import ComboBox from "../Common/ComboBox";

function AdminProductRegist() {
    const [isActive, setIsActive] = useState(false);
    const [baseImage, setBaseImage] = useState(null);
    const [detailImages, setDetailImages] = useState([]);
    const category ={

    }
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
                    <div className="admin_product_regist_content_top_left">
                        <div className="admin_product_regist_content_top_left_base">
                            <div className="admin_product_regist_content_top_left_base_title">
                                <div className="admin_product_regist_content_top_left_base_title_left">
                                    <h3>01 상품 기본정보</h3>
                                    <p>상품명&middot;상품번호&middot;카테고리&middot;브랜드</p>
                                </div>
                                <div className="admin_product_regist_content_top_left_base_title_right">
                                    <Toggle position="left" name="rocketYn" checked={isActive} onChange={(e) => setIsActive(e.target.checked)}>
                                        <img src={Roket} alt="로켓그로스아이콘"/>
                                        <span>로켓그로스</span>
                                    </Toggle>
                                </div>
                            </div>
                            <div className="admin_product_regist_content_top_left_base_form">
                                <div className="form-group1">
                                    <p>상품명 <span className="required">*</span></p>
                                    <input type="text" placeholder="상품명을 입력하세요." className="product_name"/>
                                </div>
                                <div className="form-group2">
                                    <div className="form-group2-left">
                                        <p>상품번호 <span className="required">*</span></p>
                                        <input type="text" placeholder="상품번호를 입력하세요."/>
                                    </div>
                                    <div className="form-group2-right">
                                        <p>브랜드 / 제조사</p>
                                        <input type="text" placeholder="상품번호를 입력하세요."/>
                                    </div>
                                </div>
                                <div className="form-group3">
                                    <div className="form-group3-left">
                                        <p>1Depth 카테고리<span className="required">*</span></p>
                                        <input type="text" placeholder="1Depth카테고리를 선택하세요."/>
                                    </div>
                                    <div className="form-group3-center">
                                        <p>2Depth 카테고리<span className="required">*</span></p>
                                        <input type="text" placeholder="상품번호를 입력하세요."/>
                                    </div>
                                    <div className="form-group3-right">
                                        <p>3Depth 카테고리 <span className="required">*</span></p>
                                        <input type="text" placeholder="상품번호를 입력하세요."/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="admin_product_regist_content_top_right">
                        <ImageUpload label="THUMB IMG" width="151px" height="156px" value={baseImage} onChange={setBaseImage}/>
                    </div>
                </div>
                <div className="admin_product_regist_content_bottom">
                    <MultiImageUpload
                        name="detailImages"
                        label="DETAIL IMG"
                        width="100%"
                        height="250px"
                        previewWidth="140px"
                        previewHeight="180px"
                        value={detailImages}
                        onChange={setDetailImages}
                        maxCount={10}
                        maxSize={10}
                    />
                </div>
            </section>

        </>
    );
}

export default AdminProductRegist;