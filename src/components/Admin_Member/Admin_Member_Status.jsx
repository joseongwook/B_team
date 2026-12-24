// [역할] 회원 상태를 바꾸기 전에 변경 사유와 확인 여부를 받습니다.
// [흐름] 저장은 부모가 전달한 onSave에 맡기고 실패하면 창 안에 오류를 표시합니다.

import React, { useState } from 'react';
import "../styles/admin_member_detail.scss";

function AdminMemberStatus({ members = [], currentStatus = '', onClose, onSave }) {
    const [status, setStatus] = useState('');
    const [reason, setReason] = useState('');
    const [confirmed, setConfirmed] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async () => {
        if (!status) {
            setErrorMessage('변경할 계정 상태를 선택해 주세요.');
            return;
        }
        if (!reason.trim()) {
            setErrorMessage('변경 사유를 입력해 주세요.');
            return;
        }
        if (!confirmed) {
            setErrorMessage('관리자 확인 항목을 체크해 주세요.');
            return;
        }

        setIsSaving(true);
        setErrorMessage('');
        try {
            await onSave({ status, status_reason: reason.trim(), confirmed });
        } catch (error) {
            setErrorMessage(error.response?.data?.message || '회원 상태를 변경하지 못했습니다.');
        } finally {
            setIsSaving(false);
        }
    };

    const memberNames = members.map((member) =>
        member.name ? `${member.name} (${member.memberId})` : `회원번호 ${member.memberId}`
    ).join(', ');

    return (
        <div className="dim">
            <div className="admin_member_status">
                <section className="admin_member_status_title">
                    <div>
                        <h2>회원 계정 상태 변경</h2>
                        <p>계정 제한 시 이용 상태가 즉시 반영됩니다.</p>
                    </div>
                    <div className="admin_member_status_current">
                        <span>현재 상태</span>
                        <strong className={`member_status_badge ${String(currentStatus).toLowerCase()}`}>{currentStatus || '정상'}</strong>
                    </div>
                </section>
                <section className="admin_member_status_content1">
                    <ul>
                        <li><div>대상 회원</div><div>{memberNames || '회원명 · 회원번호'}</div></li>
                    </ul>
                </section>
                <section className="admin_member_status_content2">
                    <div className="admin_member_status_content2_title">
                        <h3>변경할 계정 상태 <span className="required">*</span></h3>
                    </div>
                    <div className="status_div">
                        <input type="radio" name="status" id="status1" checked={status === 'normal'} onChange={() => setStatus('normal')} />
                        <label htmlFor="status1" className="status_btn">정상</label>
                        <input type="radio" name="status" id="status2" checked={status === 'restricted'} onChange={() => setStatus('restricted')} />
                        <label htmlFor="status2" className="status_btn">이용제한</label>
                        <input type="radio" name="status" id="status3" checked={status === 'paused'} onChange={() => setStatus('paused')} />
                        <label htmlFor="status3" className="status_btn">일시정지</label>
                    </div>
                </section>
                <section className="admin_member_status_content3">
                    <div className="admin_member_status_content3_title">
                        <h3>변경사유 <span className="required">*</span></h3>
                    </div>
                    <div className="reason_div">
                        <textarea name="status_reason" id="status_reason" cols="30" rows="10" value={reason} onChange={(event) => setReason(event.target.value)} />
                    </div>
                </section>
                <section className="admin_member_status_content4">
                    <div className="admin_member_status_content4_title">
                        <h3>관리자 확인</h3>
                    </div>
                    <div className="confirm_div">
                        <input type="checkbox" name="confirm" id="confirm" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} /> <span>회원에게 미치는 영향 및 변경 이력 기록을 확인했습니다.</span>
                    </div>
                    <div className="confirm_info">
                        <p>주의: 이용 제한 시 회원 서비스 이용이 제한됩니다.</p>
                        <span>회복 및 해제는 별도의 정책에 따라 처리합니다.</span>
                    </div>
                </section>
                <section className="admin_member_status_content5">
                    {errorMessage && <p className="status_error" role="alert">{errorMessage}</p>}
                    <input type="button" value="취소하기" className="btn cancel_btn" onClick={onClose} disabled={isSaving}/>
                    <input type="button" value={isSaving ? '변경 중...' : '상태변경'} className="btn update_btn" onClick={handleSubmit} disabled={isSaving}/>
                </section>
            </div>
        </div>
    );
}

export default AdminMemberStatus;