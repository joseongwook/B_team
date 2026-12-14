import React from 'react';
import "../styles/admin_member_detail.scss";
import img from "../images/main/main_slide_img01.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faAngleRight} from '@fortawesome/free-solid-svg-icons';
function AdminMember() {
    return (
        <div className="admin_member_detail">
            <section className="admin_member_detail_title">
                <div className="admin_member_detail_title_left">
                    <h2>회원 상세정보</h2>
                    <p>회원 기본정보&middot;주문&middot;문의&middot;리뷰&middot;관리 이력을 한 화면에서 확인합니다.</p>
                </div>
                <div className="admin_member_detail_title_right">
                    <input type="button" value="목록으로" className="btn list_btn"/>
                    <input type="button" value="상태변경" className="btn status_btn"/>
                </div>
            </section>

            <section className="admin_member_detail_content1">
                <div className="admin_member_detail_content1_left">
                    <div className="admin_member_detail_content_banner">
                        <span>김</span>
                    </div>
                    <div className="admin_member_detail_content_info">
                        <ul>
                            <li>
                                <div className="admin_member_detail_content1_left_info_name">김민섭</div>
                                <div className="admin_member_detail_content1_left_info_status">
                                    <div className="radius gr">정상</div>
                                    <div className="radius wh">골드</div>
                                </div>
                            </li>
                            <li>회원번호</li>
                            <li>이메일</li>
                            <li>가입일 : ??? / 최근로그인 : ???</li>
                        </ul>
                    </div>
                </div>
                <div className="admin_member_detail_content1_right">
                    <ul>
                        <li>
                            <p>총주문</p>
                            <span>???건</span>
                        </li>
                        <li>
                            <p>누적결제</p>
                            <span>???원</span>
                        </li>
                        <li>
                            <p>작성리뷰</p>
                            <span>???건</span>
                        </li>
                    </ul>
                </div>
            </section>
            <section className="admin_member_detail_content2">
                <div className="admin_member_detail_content2_left">
                    <div className="admin_member_detail_content2_left_title">
                        <h3>회원 기본정보</h3>
                        <p>필수 가입 정보 및 등록 연락처</p>
                    </div>
                    <div className="admin_member_detail_content2_left_contents">
                        <div className="admin_member_detail_content2_left_item">
                            <p>회원번호</p>
                            <span>1234556</span>
                        </div>
                        <div className="admin_member_detail_content2_left_item">
                            <p>회원명</p>
                            <span>12345</span>
                        </div>
                        <div className="admin_member_detail_content2_left_item">
                            <p>이메일</p>
                            <span>TXT@TXT.TXT</span>
                        </div>
                        <div className="admin_member_detail_content2_left_item">
                            <p>연락처</p>
                            <span>010-2345-1234</span>
                        </div>
                        <div className="admin_member_detail_content2_left_item">
                            <p>가입경로</p>
                            <span>TXT</span>
                        </div>
                        <div className="admin_member_detail_content2_left_item">
                            <p>개인정보 동의</p>
                            <span>TXT</span>
                        </div>
                    </div>
                </div>
                <div className="admin_member_detail_content2_right">
                    <div className="admin_member_detail_content2_right_title">
                        <h3>계정&middot;등급 관리</h3>
                        <p>회원의 활동 권한 및 등급을 관리합니다.</p>
                    </div>
                    <div className="admin_member_detail_content2_right_contents">
                        <ul>
                            <li>
                                <div><span>현재회원등급</span></div>
                                <div className="radius gd">골드</div>
                            </li>
                            <li><span>계정상태</span><div className="radius gre">정상</div></li>
                            <li><span>이용 제한 / 블랙리스트</span><div className="radius gre">정상</div></li>
                        </ul>
                    </div>
                    <div className="admin_member_detail_content2_right_btn">
                        <input type="button" value="등급변경" className="btn level_btn"/>
                        <input type="button" value="이용제한&middot;블랙리스트" className="btn black_btn"/>
                    </div>
                </div>
            </section>
            <div className="admin_member_detail_content">
                <section className="admin_member_detail_content3">
                    <div className="admin_member_detail_content3_top">
                        <div className="admin_member_detail_content3_top_title">
                            <h3>최근&middot;주문내역</h3>
                            <p>총 14건 &middot; 최근 주문순</p>
                        </div>
                        <div className="admin_member_detail_content3_top_item">
                            <table>
                                <thead>
                                    <tr>
                                        <th>주문번호</th>
                                        <th>상품</th>
                                        <th>결제금액</th>
                                        <th>상태</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>111</td>
                                        <td>222</td>
                                        <td>333</td>
                                        <td>444</td>
                                    </tr>
                                    <tr>
                                        <td>111</td>
                                        <td>222</td>
                                        <td>333</td>
                                        <td>444</td>
                                    </tr>
                                    <tr>
                                        <td>111</td>
                                        <td>222</td>
                                        <td>333</td>
                                        <td>444</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="admin_member_detail_content3_bottom">
                        <div className="admin_member_detail_content3_bottom_title">
                            <h3>리뷰 &middot; 상품 활동</h3>
                            <p>최근 회원 활동을 확인하는 운영 참고 영역</p>
                        </div>
                        <div className="admin_member_detail_content3_bottom_item">
                            <ul>
                                <li><div className="radius review">리뷰작성</div><span>123</span></li>
                                <li><div className="radius review">리뷰작성</div><span>123</span></li>
                                <li><div className="radius qna">1:1문의</div><span>123</span></li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="admin_member_detail_content4">
                    <div className="admin_member_detail_content4_top">
                        <div className="admin_member_detail_content4_top_title">
                            <h3>배송지 &middot; 계정 보안</h3>
                            <p>민감 정보는 최소한으로 노출합니다.</p>
                        </div>
                        <div className="admin_member_detail_content4_top__item">
                            <ul>
                                <li>
                                    <p>기본배송지</p>
                                    <span>경기도하남시하남구 하남동 하남로 111번지 11-1</span>
                                </li>
                                <li><span>최근 비밀번호 변경</span> : <span>1929.39.29</span></li>
                            </ul>
                        </div>
                    </div>
                    <div className="admin_member_detail_content4_center"></div>
                    <div className="admin_member_detail_content4_bottom"></div>
                </section>
            </div>
        </div>
    );
}

export default AdminMember;