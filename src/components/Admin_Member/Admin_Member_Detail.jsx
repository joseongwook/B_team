// [역할] 선택한 회원의 상세 정보를 표시합니다.
// [흐름] 회원 번호를 기준으로 데이터를 조회하고 상태 변경 창에 대상 정보를 전달합니다.

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import AdminMemberStatus from './Admin_Member_Status';
import "../styles/admin_member_detail.scss";
import apiClient from "../../apiClient";

const formatDate = (value) => {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value).slice(0, 10).replaceAll('-', '.');
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
};

function AdminMemberDetail() {
    const navigate = useNavigate();
    const { m_id } = useParams();
    const [isStatus, setIsStatus] = useState(false);
    const [detail, setDetail] = useState(null);
    const [loadError, setLoadError] = useState('');
    useEffect(() => {
        if (!m_id) return;
        apiClient.get(`/api/adminMember/detail/${m_id}`)
            .then(({ data }) => setDetail(data.member ?? data.Member ?? data.detail ?? data))
            .catch((error) => setLoadError(error.response?.data?.message || '회원 상세 정보를 불러오지 못했습니다.'));
    }, [m_id]);
    const handleStatus = () => {
        setIsStatus(!isStatus);
    }
    const handleStatusSave = async (changes) => {
        await apiClient.put('/api/adminMember/bulkStatusUpdate', {
            memberIds: [m_id],
            m_ids: [m_id],
            status: changes.status,
            status_reason: changes.status_reason,
            confirmed: changes.confirmed,
        });
        setIsStatus(false);
        setDetail((current) => current ? { ...current, member_status: changes.status, status_name: changes.status } : current);
    };
    const memberName = detail?.user_name ?? detail?.member_name ?? detail?.name ?? '-';
    const memberEmail = detail?.email ?? detail?.user_id ?? '-';
    const memberPhone = detail?.telNo ?? detail?.tel_no ?? '-';
    const memberLevel = detail?.levelName ?? detail?.member_level_name ?? detail?.member_level ?? detail?.level ?? detail?.grade ?? '-';
    const memberStatus = detail?.status_name ?? detail?.account_status ?? detail?.member_status ?? '정상';
    const orders = detail?.recent_orders ?? detail?.orders ?? [];
    const orderCount = detail?.order_count ?? detail?.orderCount ?? orders.length;
    const reviewCount = detail?.review_count ?? detail?.reviewCount ?? 0;
    const wishCount = detail?.wish_count ?? detail?.wishCount ?? 0;
    const inquiryCount = detail?.inquiry_count ?? detail?.inquiryCount ?? 0;
    const address = detail?.address ?? detail?.default_address ?? '-';
    const addressDetail = detail?.address_detail ?? null;
    const passwordChangedAt = detail?.password_changed_at ?? detail?.passwordChangedAt;
    const statusHistory = detail?.status_history ?? [];
    const adminNotes = detail?.admin_notes ?? [];
    const joinDate = detail?.joinDate ?? detail?.joinedAt ?? detail?.join_date;
    const lastLogin = detail?.lastLogin ?? detail?.lastLoginAt ?? detail?.last_login;
    const blacklistYn = detail?.blacklistYn ?? detail?.blacklist_yn ?? 'N';
    const statusLabel = { normal: '정상', active: '정상', dormant: '휴면', restricted: '이용제한', paused: '일시정지' }[memberStatus] ?? memberStatus;
    const levelLabel = {
        normal: '일반',
        wow: '와우',
        bronze: '브론즈',
        silver: '실버',
        gold: '골드',
        platinum: '플래티넘',
        diamond: '다이아',
        master: '마스터',
        challenger: '챌린저',
    }[String(memberLevel).toLowerCase()] ?? memberLevel;
    return (
        <div className="admin_member_detail">
            {isStatus && <AdminMemberStatus members={[{ memberId: m_id, name: memberName }]} currentStatus={memberStatus} onClose={() => setIsStatus(false)} onSave={handleStatusSave}/>}
            <section className="admin_member_detail_title admin_page_title">
                <div className="admin_member_detail_title_left">
                    <h2 className="admin_page_heading">회원 상세정보</h2>
                    <p>회원 기본정보&middot;주문&middot;문의&middot;리뷰&middot;관리 이력을 한 화면에서 확인합니다.</p>
                    <div className="admin_member_detail_current_status">
                        <span>현재 상태</span>
                        <strong className={`member_status_badge ${String(memberStatus).toLowerCase()}`}>{statusLabel}</strong>
                    </div>
                </div>
                <div className="admin_member_detail_title_right">
                    <input type="button" value="목록으로" className="btn list_btn" onClick={() => navigate('/admin/member-list')}/>
                    <input type="button" value="상태변경" className="btn status_btn" onClick={handleStatus}/>
                </div>
            </section>
            {loadError && <p role="alert">{loadError}</p>}
            <section className="admin_member_detail_content2">
                <div className="admin_member_detail_content2_left">
                    <div className="admin_member_detail_content2_left_title">
                        <h3>회원 기본정보</h3>
                    </div>
                    <div className="admin_member_detail_content2_left_contents">
                        <div className="admin_member_detail_content2_left_item"><p>회원번호</p><span>{m_id || '-'}</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>회원명</p><span>{memberName}</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>이메일</p><span>{memberEmail}</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>휴대폰번호</p><span>{memberPhone}</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>가입일</p><span>{formatDate(joinDate)}</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>최근 접속일</p><span>{formatDate(lastLogin)}</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>주문수</p><span>{Number(orderCount).toLocaleString()}건</span></div>
                        <div className="admin_member_detail_content2_left_item"><p>블랙리스트</p><span>{blacklistYn === 'Y' ? '등록됨' : '정상'}</span></div>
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
                                <div><span>회원등급</span></div>
                                <div className="radius gd">{levelLabel}</div>
                            </li>
                            <li><span>이용 제한</span><div className={`radius ${blacklistYn === 'Y' ? 'restricted' : 'gre'}`}>{blacklistYn === 'Y' ? '제한' : '없음'}</div></li>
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
                            <p>총 {Number(orderCount).toLocaleString()}건 &middot; 최근 주문순</p>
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
                                    {orders.slice(0, 5).map((order, index) => (
                                        <tr key={order.order_id ?? order.id ?? index}>
                                            <td>{order.order_no ?? order.order_id ?? order.id ?? '-'}</td>
                                            <td>{order.productName ?? order.product_name ?? order.product ?? '-'}</td>
                                            <td>{Number(order.paymentAmount ?? order.payment_amount ?? order.amount ?? 0).toLocaleString()}원</td>
                                            <td>{order.status_name ?? order.status ?? '-'}</td>
                                        </tr>
                                    ))}
                                    {orders.length === 0 && <tr><td colSpan="4">주문 내역이 없습니다.</td></tr>}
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
                                <li><div className="radius review">리뷰작성</div><span>{reviewCount}</span></li>
                                <li><div className="radius review">찜한상품</div><span>{wishCount}</span></li>
                                <li><div className="radius qna">1:1문의</div><span>{inquiryCount}</span></li>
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
                        <div className="admin_member_detail_content4_top_item">
                            <ul>
                                <li>
                                    <p>기본배송지</p>
                                    <span>{address}</span>
                                </li>
                                {addressDetail?.recipient_name && <li><span className="title">수령인</span> : <span className="date">{addressDetail.recipient_name} ({addressDetail.recipient_phone || '-'})</span></li>}
                                {addressDetail?.postal_code && <li><span className="title">우편번호</span> : <span className="date">{addressDetail.postal_code}</span></li>}
                                <li><span className="title">최근 비밀번호 변경</span> : <span className="date">{formatDate(passwordChangedAt)}</span></li>
                            </ul>
                        </div>
                    </div>
                    <div className="admin_member_detail_content4_center">
                        <div className="admin_member_detail_content4_center_title">
                            <h3>문의 &middot; 고객센터 이력</h3>
                            <p>최근 상담 이력: {inquiryCount}건</p>
                        </div>
                        <div className="admin_member_detail_content4_center_item">
                            <ul>
                                {inquiryCount === 0 && <li><div className="qnaHistoryTitle">등록된 고객센터 문의 이력이 없습니다.</div></li>}
                            </ul>
                        </div>
                    </div>
                    <div className="admin_member_detail_content4_bottom">
                        <div className="admin_member_detail_content4_bottom_title">
                            <h3>관리 이력 &middot; 위험 작업</h3>
                            <p>계정 차단 및 변경 작업은 사유를 기록합니다.</p>
                        </div>
                        <div className="admin_member_detail_content4_bottom_item">
                            {adminNotes.length === 0 && statusHistory.length === 0
                                ? <p>등록된 관리 이력이 없습니다.</p>
                                : (
                                    <ul className="admin_member_history_list">
                                        {statusHistory.slice(0, 5).map((history) => (
                                            <li key={history.history_id}>
                                                상태 변경: {history.beforeStatusName || '-'} → {history.afterStatusName || '-'}
                                                {history.reason ? ` (${history.reason})` : ''} · {formatDate(history.created_at)}
                                            </li>
                                        ))}
                                        {adminNotes.slice(0, 5).map((note) => (
                                            <li key={note.note_id}>
                                                메모: {note.content} · {formatDate(note.created_at)}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default AdminMemberDetail;