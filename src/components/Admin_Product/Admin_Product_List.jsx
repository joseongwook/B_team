import React, {useEffect, useState} from 'react';
import '../styles/admin_product_list.scss';
import product1 from '../images/my_page/product1.svg';
import AdminProductStatusUpdate from './Admin_Product_Status_Update';
import ComboBox from "../Common/ComboBox";
import apiClient from "../../apiClient";

function AdminProductList(props) {

    const [adminupdate, setAdminupdate] = useState(true);
    const [category, setCategory] = useState("");
    const categoryOptions = [
        { value: "패션", label: "패션" },
        { value: "뷰티", label: "뷰티" },
        { value: "식품", label: "식품" },
        { value: "주방", label: "주방" },
        { value: "가전기기", label: "가전기기" },
        { value: "유아동", label: "유아동" }
    ];
    const [productCount, setProductCount] = useState({});
    const [normalCount, setNormalCount] = useState({});
    const [hiddenCount, setHiddenCount] = useState({});
    const [lowStock, setLowStock] = useState({});
    const [initListData, setInitListData] = useState({})

    useEffect(() => {
        apiClient.get('/api/adminProduct/getData')
            .then(res => {
                setProductCount(res.data.productCount);
                setNormalCount(res.data.normalCount);
                setHiddenCount(res.data.hiddenCount);
                setLowStock(res.data.lowStock);
                setInitListData(res.data.initListData);
                console.log(res.data.initListData);
            })
            .catch(err => console.log(err));
    }, []);

    return (
        <>
            {adminupdate && <AdminProductStatusUpdate onClose={() => setAdminupdate(false)}/>}
            <div className="admin_product_list_title">
                <div className="admin_product_list_title_left">
                    <h2>상품목록</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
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
                            <span>{productCount[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square green"/><span className="admin_product_status_item">정상</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{normalCount[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square yellow"/><span className="admin_product_status_item">재고부족</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{lowStock[0]?.count ?? 0}건</span>
                        </div>
                    </li>
                    <li>
                        <div className="admin_product_status_item_title">
                            <span className="admin_status_square red"/><span className="admin_product_status_item">품절&middot;숨김</span>
                        </div>
                        <div className="admin_product_status_item_count">
                            <span>{hiddenCount[0]?.count ?? 0}건</span>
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
                                <ul className="admin_product_list_filter_content_li_ul">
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
                                <ComboBox
                                    label="카테고리 선택"
                                    name="category"
                                    options={categoryOptions}
                                    value={category}
                                    onChange={setCategory}
                                    width="200px"
                                />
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
                        <input type="text" placeholder="상품명, 상품번호, 카테고리명으로 검색"/>
                        <select name="search_sort" id="search_sort">
                            <option value="">최근상품순</option>
                            <option value="name_asc">상품명 오름차순</option>
                            <option value="name_desc">상품명 내림차순</option>
                            <option value="price_asc">낮은 가격 순</option>
                            <option value="price_desc">높은 가격 순</option>
                        </select>
                        <button>검색</button>
                    </div>
                    <div className="admin_product_list_items_buttons">
                        <div>
                            <span className="admin_square"/>4건 선택됨
                        </div>
                        <div>
                            <button>일괄 상태 변경</button>
                            <button>선택 상품 삭제</button>
                        </div>
                    </div>
                    <div className="admin_product_list_items_table">
                        <table>
                            <caption>상품 목록</caption>
                            <colgroup>
                                <col style={{ width: '5%' }} />
                                <col style={{ width: '20%' }} />
                                <col style={{ width: '30%' }} />
                                <col style={{ width: '10%' }} />
                                <col style={{ width: '10%' }} />
                                <col style={{ width: '10%' }} />
                                <col style={{ width: '15%' }} />
                            </colgroup>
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
                            {initListData.map((item, index) => (
                                <tr key={index}>
                                    <th><input type="checkbox"/></th>
                                    <td className="product_title">
                                        <div className="admin_product_list_items_table_img">
                                            <img src={product1} alt="상품 이미지"/>
                                        </div>
                                        <div className="admin_product_list_items_table_info">
                                            <p>상품명</p>
                                            <span>설명</span>
                                        </div>
                                    </td>
                                    <td>{}</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button onClick={() => setAdminupdate(true)}>관리</button></td>
                                </tr>
                            ))}
                                <tr>

                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td className="product_title">
                                        <div className="admin_product_list_items_table_img">
                                            <img src="product_image.jpg" alt="상품 이미지"/>
                                        </div>
                                        <div className="admin_product_list_items_table_info">
                                            <p>상품명</p>
                                            <span>설명</span>
                                        </div>
                                    </td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td className="product_title">
                                        <div className="admin_product_list_items_table_img">
                                            <img src="product_image.jpg" alt="상품 이미지"/>
                                        </div>
                                        <div className="admin_product_list_items_table_info">
                                            <p>상품명</p>
                                            <span>설명</span>
                                        </div>
                                    </td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td className="product_title">
                                        <div className="admin_product_list_items_table_img">
                                            <img src="product_image.jpg" alt="상품 이미지"/>
                                        </div>
                                        <div className="admin_product_list_items_table_info">
                                            <p>상품명</p>
                                            <span>설명</span>
                                        </div>
                                    </td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button>관리</button></td>
                                </tr>
                                <tr>
                                    <th><input type="checkbox"/></th>
                                    <td className="product_title">
                                        <div className="admin_product_list_items_table_img">
                                            <img src="product_image.jpg" alt="상품 이미지"/>
                                        </div>
                                        <div className="admin_product_list_items_table_info">
                                            <p>상품명</p>
                                            <span>설명</span>
                                        </div>
                                    </td>
                                    <td>카테고리명</td>
                                    <td>10,000원</td>
                                    <td>100</td>
                                    <td>판매중</td>
                                    <td><button onClick={() => setAdminupdate(true)}>관리</button></td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="admin_product_list_items_table_bottom">
                            <div className="admin_product_list_items_table_bottom_left">
                                <span>총13개상품</span>
                            </div>
                            <div className="admin_product_list_items_table_bottom_right">
                                <ul>
                                    <li><button>이전</button></li>
                                    <li><button>1</button></li>
                                    <li><button>2</button></li>
                                    <li><button>3</button></li>
                                    <li><button>4</button></li>
                                    <li><button>5</button></li>
                                    <li><button>6</button></li>
                                    <li><button>7</button></li>
                                    <li><button>8</button></li>
                                    <li><button>9</button></li>
                                    <li><button>다음</button></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminProductList;