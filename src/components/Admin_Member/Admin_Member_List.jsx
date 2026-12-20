import React from 'react';
import "../styles/admin_member_list.scss";
import ComboBox from "../Common/ComboBox";
function AdminMemberList() {
    const levelOptions = [
        { value:"", label: "전체 등급"},
        { value:"bronze", label: "브론즈"},
        { value:"silver", label: "실버"},
        { value:"gold", label: "골드"},
        { value:"platinum", label: "플래티넘"},
        { value:"diamond", label: "다이아"},
        { value:"master", label: "마스터"},
        { value:"challenger", label: "챌린저"}
    ];
    const dateOptions = [
        { value:"", label: "전체"},
        { value:"7", label: "1주일"},
        { value:"30", label: "1개월"},
        { value:"90", label: "3개월"},
        { value:"180", label: "6개월"},
        { value:"365", label: "1년"},
        { value:"1095", label: "3년"}
    ];
    const sortOption = [
        {value:"join", label:"최근가입순"},
        {value:"level", label:"회원등급순"}
    ]
    const [selectedLevel, setSelectedLevel] = React.useState("");
    const [selectedDate, setSelectedDate] = React.useState("");
    const [selectedSort, setSelectedSort] = React.useState("");
    return (
        <div className="admin_member_wrap">
            <section className="admin_member_title admin_page_title">
                <div className="admin_member_title_left">
                    <h2 className="admin_page_heading">회원 리스트</h2>
                    <p>상품의 판매&middot;카테고리&middot;가격&middot;재고&middot;노출 상태를 조회하고 필요한 상품을 수정합니다.</p>
                </div>
                <div className="admin_member_title_right">
                    <input type="button" value="회원정보 내보내기" className="admin_member_list_title_btn"/>
                </div>
            </section>
            <div className="admin_member_priview">
                <ul>
                    <li>
                        <div className="admin_member_priview_title">
                            <span className="square green"/>
                            <span className="admin_member_priview_text">전체 회원</span>
                        </div>
                        <p className="admin_member_priview_count">1,234</p>
                    </li>
                    <li>
                        <div className="admin_member_priview_title">
                            <span className="square yellow"/>
                            <span className="admin_member_priview_text">오늘 신규</span>
                        </div>
                        <p className="admin_member_priview_count">987개</p>
                    </li>
                    <li>
                        <div className="admin_member_priview_title">
                            <span className="square red"/><span className="admin_member_priview_text">활성 회원</span>
                        </div>
                        <p className="admin_member_priview_count">247개</p>
                    </li>
                    <li>
                        <div className="admin_member_priview_title">
                            <span className="square gray"/><span className="admin_member_priview_text">관리 필요</span>
                        </div>
                        <p className="admin_member_priview_count">0개</p>
                    </li>
                </ul>
            </div>
            <div className="admin_member_list">
                <div className="admin_member_list_filter">
                    <div className="admin_member_list_filter_title">
                        <h3>상품필터</h3>
                        <button>초기화</button>
                    </div>
                    <div className="admin_member_list_filter_content">
                        <ul>
                            <li className="admin_member_list_filter_content_li">
                                <h4>회원상태</h4>
                                <ul className="admin_member_list_filter_content_li_ul">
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
                                        <label htmlFor="low_stock">휴면</label>
                                    </li>
                                    <li>
                                        <input type="checkbox" id="out_of_stock" name="product_status" value="out_of_stock"/>
                                        <label htmlFor="out_of_stock">이용제한&middot;숨김</label>
                                    </li>
                                </ul>
                            </li>
                            <li className="admin_member_list_filter_content_li">
                                <div className="level_title">
                                    <h4>회원 등급</h4>
                                </div>
                                <div className="level_content">
                                    <ComboBox options={levelOptions} value={selectedLevel} onChange={setSelectedLevel} name="level" placeholder={"전체 등급"}/>
                                </div>
                            </li>
                            <li className="admin_member_list_filter_content_li">
                                <div className="join_title">
                                    <h4>가입기간</h4>
                                </div>
                                <div className="join_content">
                                    <ComboBox options={dateOptions} value={selectedDate} onChange={setSelectedDate} name="level" placeholder={"전체"} direction="up"/>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="admin_member_list_filter_button">
                        <button>초기화</button>
                        <button>필터 적용</button>
                    </div>
                </div>
                <div className="admin_member_list_items">
                    <div className="admin_member_list_items_title">
                        <h3>회원목록</h3>
                        <p>총 24,568명</p>
                    </div>
                    <div className="admin_member_list_items_search">
                        <input type="text" placeholder="회원명, 회원번호 또는 이메일 검색"/>
                            <ComboBox options={sortOption} value={selectedSort} onChange={setSelectedSort} name="level" placeholder={"최근가입순"} width={"218px"} height={"47px"}/>
                        <button className={"member_search"}>검색</button>
                    </div>
                    <div className="admin_member_list_items_buttons">
                        <div>
                            <span className="admin_square"/>4건 선택됨
                        </div>
                        <div>
                            <button>일괄 상태 변경</button>
                            <button>선택 상품 삭제</button>
                        </div>
                    </div>
                    <div className="admin_member_list_items_table">
                        <table>
                            <caption>상품 목록</caption>
                            <colgroup>
                                <col style={{ width: '5%' }} />
                                <col style={{ width: '20%' }} />
                                <col style={{ width: '10%' }} />
                                <col style={{ width: '15%' }} />
                                <col style={{ width: '15%' }} />
                                <col style={{ width: '10%' }} />
                                <col style={{ width: '10%' }} />
                                <col style={{ width: '10%' }} />
                            </colgroup>
                            <thead>
                            <tr>
                                <th><input type="checkbox"/></th>
                                <td>회원정보</td>
                                <td>회원등급</td>
                                <td>가입일</td>
                                <td>최근접속</td>
                                <td>주문수</td>
                                <td>상태</td>
                                <td>관리</td>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <th><input type="checkbox"/></th>
                                <td className="member_title">
                                    <div className="admin_member_list_items_table_round">
                                        <span className={"round"}>김</span>
                                    </div>
                                    <div className="admin_member_list_items_table_info">
                                        <span>김민섭</span>
                                    </div>
                                </td>
                                <td>챌린저</td>
                                <td>1983.12.19</td>
                                <td>2026.12.11</td>
                                <td>105건</td>
                                <td>정상</td>
                                <td><button>관리</button></td>
                            </tr>
                            <tr>
                                <th><input type="checkbox"/></th>
                                <td className="member_title">
                                    <div className="admin_member_list_items_table_round">
                                        <span className={"round"}>김</span>
                                    </div>
                                    <div className="admin_member_list_items_table_info">
                                        <span>김민섭</span>
                                    </div>
                                </td>
                                <td>챌린저</td>
                                <td>1983.12.19</td>
                                <td>2026.12.11</td>
                                <td>105건</td>
                                <td>정상</td>
                                <td><button>관리</button></td>
                            </tr>
                            <tr>
                                <th><input type="checkbox"/></th>
                                <td className="member_title">
                                    <div className="admin_member_list_items_table_round">
                                        <span className={"round"}>김</span>
                                    </div>
                                    <div className="admin_member_list_items_table_info">
                                        <span>김민섭</span>
                                    </div>
                                </td>
                                <td>챌린저</td>
                                <td>1983.12.19</td>
                                <td>2026.12.11</td>
                                <td>105건</td>
                                <td>정상</td>
                                <td><button>관리</button></td>
                            </tr>
                            <tr>
                                <th><input type="checkbox"/></th>
                                <td className="member_title">
                                    <div className="admin_member_list_items_table_round">
                                        <span className={"round"}>김</span>
                                    </div>
                                    <div className="admin_member_list_items_table_info">
                                        <span>김민섭</span>
                                    </div>
                                </td>
                                <td>챌린저</td>
                                <td>1983.12.19</td>
                                <td>2026.12.11</td>
                                <td>105건</td>
                                <td>정상</td>
                                <td><button>관리</button></td>
                            </tr>
                            <tr>
                                <th><input type="checkbox"/></th>
                                <td className="member_title">
                                    <div className="admin_member_list_items_table_round">
                                        <span className={"round"}>김</span>
                                    </div>
                                    <div className="admin_member_list_items_table_info">
                                        <span>김민섭</span>
                                    </div>
                                </td>
                                <td>챌린저</td>
                                <td>1983.12.19</td>
                                <td>2026.12.11</td>
                                <td>105건</td>
                                <td>정상</td>
                                <td><button>관리</button></td>
                            </tr>
                            </tbody>
                        </table>
                        <div className="admin_member_list_items_table_bottom">
                            <div className="admin_member_list_items_table_bottom_left">
                                <span>총 13명</span>
                            </div>
                            <div className="admin_member_list_items_table_bottom_right">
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
        </div>
    );
}

export default AdminMemberList;