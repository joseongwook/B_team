import React from 'react';
import '../styles/admin_product.scss';

function AdminProductList(props) {
    return (
        <>
            <div className="admin_product_list_title">
                <div className="admin_product_list_title_left">
                    <h2>상품목록</h2>
                    <p>상품의 판매·카테고리·가격·재고·노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_product_list_title_right">
                    <input type="button" value="상품등록" className="admin_product_list_title_btn"/>
                </div>
            </div>
            <div className="admin_product_status">
                <ul>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square gray"/><span className="admin_product_status_item">전체상품</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square green"/><span className="admin_product_status_item">정상</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square yellow"/><span className="admin_product_status_item">재고부족</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square red"/><span className="admin_product_status_item">품절&middot;숨김</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>건</span>
                        </div>
                    </li>
                </ul>
            </div>
            <div className="admin_product_list">
                <div className="admin_product_list_filter">
                    <div className="admin_product_list_filter_title">
                        <h3>상품필터</h3>
                        <button>초기화</button>
                    </div>
                    <div className="admin_product_list_filter_content">
                        <ul>
                            <li className="admin_product_list_filter_content_li">
                                <h4>상품상태</h4>
                                <ul>
                                    <li>
                                        <input type="checkbox" id="all" name="product_status" value="all"/>
                                        <label htmlFor="all">전체 상태</label>
                                    </li>
                                    <li>
                                        <input type="checkbox" id="normal" name="product_status" value="normal"/>
                                        <label htmlFor="normal">정상</label>
                                    </li>
                                    <li>
                                        <input type="checkbox" id="low_stock" name="product_status" value="low_stock"/>
                                        <label htmlFor="low_stock">재고부족</label>
                                    </li>
                                    <li>
                                        <input type="checkbox" id="out_of_stock" name="product_status" value="out_of_stock"/>
                                        <label htmlFor="out_of_stock">품절&middot;숨김</label>
                                    </li>
                                </ul>
                            </li>
                            <li className="admin_product_list_filter_content_li">
                                <h4>카테고리</h4>
                                <select name="category" id="category">
                                    <option value="">전체 카테고리</option>
                                    <option value="category1">카테고리 1</option>
                                    <option value="category2">카테고리 2</option>
                                    <option value="category3">카테고리 3</option>
                                </select>
                            </li>
                            <li className="admin_product_list_filter_content_li">
                                <div className="price_title"><h4>가격범위</h4></div>
                                <div className="price_content">
                                    <input type="text" id="price_min" name="price_min" placeholder="최소가격"/>
                                    <input type="text" id="price_max" name="price_max" placeholder="최대가격"/>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="admin_product_list_filter_button">
                        <button>초기화</button>
                        <button>필터 적용</button>
                    </div>
                </div>
                <div className="admin_product_list_items">
                    <div className="admin_product_list_items_title">
                        <h3>상품목록</h3>
                        <p>총 24,568개 상품</p>
                    </div>
                    <div className="admin_product_list_items_search">

                    </div>
                    <div className="admin_product_list_items_buttons">

                    </div>
                    <div className="admin_product_list_items_table">
                        <table>
                            <thead>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td>상품/상품번호</td>
                                    <td>카테고리</td>
                                    <td>판매가</td>
                                    <td>재고</td>
                                    <td>현재상태</td>
                                    <td>관리</td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td><div><img src="product_image.jpg" alt="상품 이미지"/></div><div>상품명</div></td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td><div><img src="product_image.jpg" alt="상품 이미지"/></div><div>상품명</div></td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td><div><img src="product_image.jpg" alt="상품 이미지"/></div><div>상품명</div></td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td><div><img src="product_image.jpg" alt="상품 이미지"/></div><div>상품명</div></td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td><div><img src="product_image.jpg" alt="상품 이미지"/></div><div>상품명</div></td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="admin_product_list_items_table_bottom">
                            <div className="admin_product_list_items_table_bottom_left">
                                <span>총13개상품</span>
                            </div>
                            <div className="admin_product_list_items_table_bottom_right">
                                <button>이전</button> 1 2 3 4 5 6 7 8 9 <button>다음</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminProductList;