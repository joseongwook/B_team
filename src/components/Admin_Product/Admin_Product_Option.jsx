import React, {useState} from 'react';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faSearch} from "@fortawesome/free-solid-svg-icons";
import ProductSelectTable from "../Common/ProductSelectTable";

function AdminProductOption({onClose}) {

    const [products, setProducts] = useState([
        {
            product_id: 100001,
            product_name: "베이직 라운드 티셔츠",
            brand_name: "무신사 스탠다드",
            thumb_image: "/images/products/product01.jpg",
            category_name: "패션 · 여성의류 · 티셔츠",
            stock: 120
        },
        {
            product_id: 100002,
            product_name: "오버핏 옥스포드 셔츠",
            brand_name: "유니클로",
            thumb_image: "/images/products/product02.jpg",
            category_name: "패션 · 남성의류 · 셔츠",
            stock: 85
        },
        {
            product_id: 100003,
            product_name: "데일리 와이드 팬츠",
            brand_name: "스파오",
            thumb_image: null,
            category_name: "패션 · 여성의류 · 팬츠",
            stock: 50
        },
        {
            product_id: 100004,
            product_name: "데일리 와이드 팬츠",
            brand_name: "스파오",
            thumb_image: null,
            category_name: "패션 · 여성의류 · 팬츠",
            stock: 50
        },
        {
            product_id: 100005,
            product_name: "데일리 와이드 팬츠",
            brand_name: "스파오",
            thumb_image: null,
            category_name: "패션 · 여성의류 · 팬츠",
            stock: 50
        }
    ]);
    const [selectedProducts, setSelectedProducts] = useState([]);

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
                    <div className="product_list">
                        <ProductSelectTable data={products}   maxVisibleRows={3}/>
                    </div>
                    <div className="product_option_add">
                        <input type="button" value="옵션추가" className="product_option_add_btn"/>
                    </div>
                </div>

                <div className="product_option_ins_group">
                    <div className="product_option_ins_title">
                        <p>추가된 옵션</p>
                        <input type="button" value="선택된 항목 삭제"/>
                    </div>
                    <div className="product_option_ins_group_item">
                        <ProductSelectTable data={products} maxVisibleRows={3}/>
                    </div>
                    <div className="product_option_save">
                        <input type="button" className="product_option_cancel_btn" onClick={onClose} value="취소"/><input type="button" className="product_option_save_btn" value="등록"/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminProductOption;