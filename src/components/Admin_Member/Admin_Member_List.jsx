// [역할] 회원 목록을 검색하고 관리할 대상을 선택합니다.
// [흐름] 검색 조건과 현재 페이지를 바탕으로 조회할 회원 범위를 정합니다.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import "../styles/admin_member_list.scss";
import ComboBox from "../Common/ComboBox";
import AdminMemberStatus from './Admin_Member_Status';
import apiClient from "../../apiClient";

const levelOptions = [
    { value: "", label: "전체 등급" },
    { value: "NORMAL", label: "일반" },
    { value: "WOW", label: "와우" },
];

const dateOptions = [
    { value: "", label: "전체" },
    { value: "7", label: "1주일" },
    { value: "30", label: "1개월" },
    { value: "90", label: "3개월" },
    { value: "180", label: "6개월" },
    { value: "365", label: "1년" },
    { value: "1095", label: "3년" },
];

const sortOptions = [
    { value: "join_desc", label: "최근가입순" },
    { value: "level_desc", label: "회원등급순" },
];

const getListParams = (filters, page) => ({
    page,
    status: filters.statuses?.join(',') || undefined,
    level: filters.level || undefined,
    joinPeriod: filters.joinPeriod || undefined,
    search_text: filters.searchText?.trim() || undefined,
    sort: filters.sort || undefined,
});

const memberStatuses = ["normal", "dormant", "restricted"];

function normalizeMember(member, index) {
    const memberId = member.m_id ?? member.member_id ?? member.memberId ?? member.user_id ?? member.id ?? `unknown-${index}`;
    const status = String(member.status ?? member.account_status ?? member.member_status ?? 'normal').toLowerCase();
    const statusMap = {
        normal: '정상',
        active: '정상',
        dormant: '휴면',
        sleep: '휴면',
        restricted: '이용제한',
        suspended: '일시정지',
        hidden: '숨김',
    };

    return {
        memberId,
        name: member.user_name ?? member.member_name ?? member.name ?? member.email ?? '이름 없음',
        email: member.email ?? member.user_id ?? '',
        level: member.levelName ?? member.member_level_name ?? member.member_level ?? member.level ?? member.grade ?? '일반',
        joinDate: member.join_date ?? member.created_at ?? member.regist_date ?? '',
        lastLogin: member.last_login ?? member.lastLogin ?? member.recent_access ?? '',
        orderCount: member.order_count ?? member.orderCount ?? member.orders ?? 0,
        status,
        statusLabel: statusMap[status] ?? member.status_name ?? '정상',
    };
}

function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value).slice(0, 10).replaceAll('-', '.');
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
}

function AdminMemberList() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        statuses: [],
        level: "",
        joinPeriod: "",
        searchText: "",
        sort: "join_desc",
    });
    const [appliedFilters, setAppliedFilters] = useState({});
    const [members, setMembers] = useState([]);
    const [stats, setStats] = useState({ total: 0, today: 0, active: 0, needManage: 0 });
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedIds, setSelectedIds] = useState([]);
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [loadError, setLoadError] = useState('');

    const pageNumberLimit = 10;
    const pageNumberStart = Math.floor((currentPage - 1) / pageNumberLimit) * pageNumberLimit + 1;
    const pageNumberEnd = Math.min(pageNumberStart + pageNumberLimit - 1, totalPages);
    const visiblePages = useMemo(() => Array.from(
        { length: Math.max(0, pageNumberEnd - pageNumberStart + 1) },
        (_, index) => pageNumberStart + index
    ), [pageNumberStart, pageNumberEnd]);

    const refreshStats = useCallback(async () => {
        try {
            const { data } = await apiClient.get('/api/adminMember/getData');
            setStats({
                total: data.totalMember ?? data.memberCount ?? data.total ?? 0,
                today: data.todayNewMember ?? data.todayCount ?? data.today ?? 0,
                active: data.activeMember ?? data.activeCount ?? data.active ?? 0,
                needManage: data.needManageMember ?? data.manageCount ?? data.needManage ?? 0,
            });
        } catch (error) {
            console.error('회원 통계를 불러오지 못했습니다.', error);
        }
    }, []);

    const refreshList = useCallback(async (page = 1, filters = {}) => {
        try {
            setLoadError('');
            const { data } = await apiClient.get('/api/adminMember/searchList', {
                params: getListParams(filters, page),
            });
            const rows = data.ListData ?? data.memberList ?? data.members ?? data.list ?? [];
            const normalizedRows = Array.isArray(rows) ? rows.map(normalizeMember) : [];
            setMembers(normalizedRows);
            setTotalPages(Math.max(1, data.pagination?.totalPage ?? data.totalPages ?? data.total_page ?? 1));
            setSelectedIds([]);

            if (data.stats) {
                setStats({
                    total: data.stats.total ?? data.stats.totalMember ?? 0,
                    today: data.stats.today ?? data.stats.todayNewMember ?? 0,
                    active: data.stats.active ?? data.stats.activeMember ?? 0,
                    needManage: data.stats.needManage ?? data.stats.needManageMember ?? 0,
                });
            }
        } catch (error) {
            setLoadError(error.response?.data?.message || '회원 목록을 불러오지 못했습니다.');
        }
    }, []);

    useEffect(() => {
        refreshStats();
    }, [refreshStats]);

    useEffect(() => {
        refreshList(currentPage, appliedFilters);
    }, [refreshList, currentPage, appliedFilters]);

    const handleStatusCheckbox = (event) => {
        const { value, checked } = event.target;
        setForm((current) => {
            if (value === "all") return { ...current, statuses: checked ? [...memberStatuses] : [] };
            return {
                ...current,
                statuses: checked
                    ? [...current.statuses, value]
                    : current.statuses.filter((status) => status !== value),
            };
        });
    };

    const resetFilter = () => {
        setForm({ statuses: [], level: "", joinPeriod: "", searchText: "", sort: "join_desc" });
        setAppliedFilters({});
        setCurrentPage(1);
    };

    const applyFilter = () => {
        setAppliedFilters({ ...form });
        setCurrentPage(1);
    };

    const handleSelectAll = (event) => {
        setSelectedIds(event.target.checked ? members.map((member) => member.memberId) : []);
    };

    const handleSelectMember = (event, memberId) => {
        setSelectedIds((current) => event.target.checked
            ? [...current, memberId]
            : current.filter((id) => id !== memberId));
    };

    const handleDelete = async () => {
        if (selectedIds.length === 0) return;
        if (!window.confirm(`선택한 ${selectedIds.length}명 회원을 삭제하시겠습니까?`)) return;

        setIsDeleting(true);
        try {
            await apiClient.delete('/api/adminMember/deleteData', {
                data: { memberIds: selectedIds, m_ids: selectedIds },
            });
            await refreshList(currentPage, appliedFilters);
            await refreshStats();
        } catch (error) {
            window.alert(error.response?.data?.message || '선택 회원을 삭제하지 못했습니다.');
        } finally {
            setIsDeleting(false);
        }
    };

    const handleStatusSave = async (changes) => {
        const selectedMembers = members.filter((member) => selectedIds.includes(member.memberId));
        await apiClient.put('/api/adminMember/bulkStatusUpdate', {
            memberIds: selectedIds,
            m_ids: selectedIds,
            status: changes.status,
            status_reason: changes.status_reason,
            confirmed: changes.confirmed,
        });
        setIsStatusModalOpen(false);
        setSelectedIds([]);
        await refreshList(currentPage, appliedFilters);
        await refreshStats();
        return selectedMembers;
    };

    const downloadCsv = (rows) => {
        const headers = ['회원번호', '회원명', '이메일', '회원등급', '가입일', '최근접속', '주문수', '상태'];
        const csvRows = rows.map((member) => [
            member.memberId,
            member.name,
            member.email,
            member.level,
            formatDate(member.joinDate),
            formatDate(member.lastLogin),
            member.orderCount,
            member.statusLabel,
        ]);
        const escapeCsv = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
        const csv = '\uFEFF' + [headers, ...csvRows].map((row) => row.map(escapeCsv).join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `회원정보_${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleExport = async () => {
        setIsExporting(true);
        try {
            const response = await apiClient.get('/api/adminMember/export', {
                params: { ...getListParams(appliedFilters, 1), pageSize: 100000 },
                responseType: 'blob',
            });
            const contentType = response.headers['content-type'] || '';
            if (contentType.includes('text/csv') || contentType.includes('spreadsheet') || contentType.includes('application/vnd')) {
                const url = URL.createObjectURL(response.data);
                const link = document.createElement('a');
                link.href = url;
                link.download = `회원정보_${new Date().toISOString().slice(0, 10)}.csv`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
                return;
            }
            throw new Error('엑셀 내보내기 응답 형식이 올바르지 않습니다.');
        } catch (exportError) {
            try {
                const { data } = await apiClient.get('/api/adminMember/searchList', {
                    params: { ...getListParams(appliedFilters, 1), pageSize: 100000 },
                });
                const rows = data.ListData ?? data.memberList ?? data.members ?? data.list ?? [];
                downloadCsv((Array.isArray(rows) ? rows : []).map(normalizeMember));
            } catch (error) {
                window.alert(error.response?.data?.message || '전체 회원정보를 내보내지 못했습니다.');
            }
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="admin_member_wrap">
            {isStatusModalOpen && (
                <AdminMemberStatus members={members.filter((member) => selectedIds.includes(member.memberId))} onClose={() => setIsStatusModalOpen(false)} onSave={handleStatusSave}/>
            )}
            <section className="admin_member_title admin_page_title">
                <div className="admin_member_title_left">
                    <h2 className="admin_page_heading">회원 리스트</h2>
                    <p>회원 계정 상태를 조회하고 상태 변경 및 선택 회원 삭제를 관리합니다.</p>
                </div>
                <div className="admin_member_title_right">
                    <input type="button" value={isExporting ? "내보내는 중..." : "회원정보 내보내기"} className="admin_member_list_title_btn" onClick={handleExport} disabled={isExporting}/>
                </div>
            </section>
            <div className="admin_member_priview">
                <ul>
                    <li><div className="admin_member_priview_title"><span className="square green"/><span className="admin_member_priview_text">전체 회원</span></div><p className="admin_member_priview_count">{Number(stats.total).toLocaleString()}명</p></li>
                    <li><div className="admin_member_priview_title"><span className="square yellow"/><span className="admin_member_priview_text">오늘 신규</span></div><p className="admin_member_priview_count">{Number(stats.today).toLocaleString()}명</p></li>
                    <li><div className="admin_member_priview_title"><span className="square red"/><span className="admin_member_priview_text">활성 회원</span></div><p className="admin_member_priview_count">{Number(stats.active).toLocaleString()}명</p></li>
                    <li><div className="admin_member_priview_title"><span className="square gray"/><span className="admin_member_priview_text">관리 필요</span></div><p className="admin_member_priview_count">{Number(stats.needManage).toLocaleString()}명</p></li>
                </ul>
            </div>
            <div className="admin_member_list">
                <div className="admin_member_list_filter">
                    <div className="admin_member_list_filter_title">
                        <h3>회원필터</h3>
                        <button type="button" onClick={resetFilter}>초기화</button>
                    </div>
                    <div className="admin_member_list_filter_content">
                        <ul>
                            <li className="admin_member_list_filter_content_li">
                                <h4>회원상태</h4>
                                <ul className="admin_member_list_filter_content_li_ul">
                                    <li><input type="checkbox" id="all_member_status" value="all" checked={memberStatuses.every((status) => form.statuses.includes(status))} onChange={handleStatusCheckbox}/><label htmlFor="all_member_status">전체 상태</label></li>
                                    <li><input type="checkbox" id="member_normal" value="normal" checked={form.statuses.includes("normal")} onChange={handleStatusCheckbox}/><label htmlFor="member_normal">정상</label></li>
                                    <li><input type="checkbox" id="member_dormant" value="dormant" checked={form.statuses.includes("dormant")} onChange={handleStatusCheckbox}/><label htmlFor="member_dormant">휴면</label></li>
                                    <li><input type="checkbox" id="member_restricted" value="restricted" checked={form.statuses.includes("restricted")} onChange={handleStatusCheckbox}/><label htmlFor="member_restricted">이용제한·숨김</label></li>
                                </ul>
                            </li>
                            <li className="admin_member_list_filter_content_li">
                                <div className="level_title"><h4>회원 등급</h4></div>
                                <div className="level_content"><ComboBox options={levelOptions} value={form.level} onChange={(value) => setForm((current) => ({ ...current, level: value }))} name="level" placeholder="전체 등급"/></div>
                            </li>
                            <li className="admin_member_list_filter_content_li">
                                <div className="join_title"><h4>가입기간</h4></div>
                                <div className="join_content"><ComboBox options={dateOptions} value={form.joinPeriod} onChange={(value) => setForm((current) => ({ ...current, joinPeriod: value }))} name="joinPeriod" placeholder="전체" direction="up"/></div>
                            </li>
                        </ul>
                    </div>
                    <div className="admin_member_list_filter_button">
                        <button type="button" onClick={resetFilter}>초기화</button>
                        <button type="button" onClick={applyFilter}>필터 적용</button>
                    </div>
                </div>
                <div className="admin_member_list_items">
                    <div className="admin_member_list_items_title"><h3>회원목록</h3><p>총 {Number(stats.total).toLocaleString()}명</p></div>
                    <form className="admin_member_list_items_search" onSubmit={(event) => { event.preventDefault(); applyFilter(); }}>
                        <input type="text" value={form.searchText} onChange={(event) => setForm((current) => ({ ...current, searchText: event.target.value }))} placeholder="회원명, 회원번호 또는 이메일 검색"/>
                        <ComboBox options={sortOptions} value={form.sort} onChange={(value) => setForm((current) => ({ ...current, sort: value }))} name="sort" placeholder="최근가입순" width="218px" height="47px"/>
                        <button type="submit" className="member_search">검색</button>
                    </form>
                    <div className="admin_member_list_items_buttons">
                        <div><span className="admin_square"/>{selectedIds.length}건 선택됨</div>
                        <div>
                            <button type="button" disabled={selectedIds.length === 0} onClick={() => setIsStatusModalOpen(true)}>일괄 상태 변경</button>
                            <button type="button" disabled={selectedIds.length === 0 || isDeleting} onClick={handleDelete}>{isDeleting ? '삭제 중...' : '선택 회원 삭제'}</button>
                        </div>
                    </div>
                    {loadError && <p className="member_load_error" role="alert">{loadError}</p>}
                    <div className="admin_member_list_items_table">
                        <table>
                            <caption>회원 목록</caption>
                            <colgroup><col style={{ width: '5%' }}/><col style={{ width: '20%' }}/><col style={{ width: '10%' }}/><col style={{ width: '15%' }}/><col style={{ width: '15%' }}/><col style={{ width: '10%' }}/><col style={{ width: '10%' }}/><col style={{ width: '10%' }}/></colgroup>
                            <thead><tr><th><input type="checkbox" checked={members.length > 0 && members.every((member) => selectedIds.includes(member.memberId))} onChange={handleSelectAll}/></th><th>회원정보</th><th>회원등급</th><th>가입일</th><th>최근접속</th><th>주문수</th><th>상태</th><th>관리</th></tr></thead>
                            <tbody>
                            {members.map((member) => (
                                <tr
                                    key={member.memberId}
                                    className="admin_member_clickable_row"
                                    onClick={() => navigate(`/admin/member-detail/${member.memberId}`)}
                                >
                                    <th><input type="checkbox" checked={selectedIds.includes(member.memberId)} onClick={(event) => event.stopPropagation()} onChange={(event) => handleSelectMember(event, member.memberId)}/></th>
                                    <td className="member_title">
                                        <div className="admin_member_list_items_table_round"><span className="round">{member.name?.charAt(0) || '-'}</span></div>
                                        <div className="admin_member_list_items_table_info"><span>{member.name}</span><p>{member.email}</p></div>
                                    </td>
                                    <td>{member.level}</td>
                                    <td>{formatDate(member.joinDate)}</td>
                                    <td>{formatDate(member.lastLogin)}</td>
                                    <td>{Number(member.orderCount).toLocaleString()}건</td>
                                    <td>{member.statusLabel}</td>
                                    <td><button type="button" onClick={(event) => { event.stopPropagation(); navigate(`/admin/member-detail/${member.memberId}`); }}>관리</button></td>
                                </tr>
                            ))}
                            {Array.from({ length: Math.max(0, 5 - members.length) }, (_, index) => (
                                <tr key={`empty-${index}`} aria-hidden="true"><th/><td/><td/><td/><td/><td/><td/><td/></tr>
                            ))}
                            </tbody>
                        </table>
                        <div className="admin_member_list_items_table_bottom">
                            <div className="admin_member_list_items_table_bottom_left"><span>총 {Number(stats.total).toLocaleString()}명</span></div>
                            <div className="admin_member_list_items_table_bottom_right">
                                <ul>
                                    <li><button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1}>이전</button></li>
                                    {visiblePages.map((page) => (
                                        <li key={page}><button type="button" onClick={() => setCurrentPage(page)} disabled={currentPage === page} aria-current={currentPage === page ? "page" : undefined}>{page}</button></li>
                                    ))}
                                    <li><button type="button" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage >= totalPages}>다음</button></li>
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
