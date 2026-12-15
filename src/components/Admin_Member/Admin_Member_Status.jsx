import React,{useState} from 'react';
function AdminMemberStatus() {
    return (
        <div className="dim">
            <div className="admin_member_status">
                <section className="admin_member_status_title">
                    <h2>회원 계정 상태 변경</h2>
                    <p>계정 제한 시 이용 상태가 즉시 반영됩니다.</p>
                </section>
                <section className="admin_member_status_content1">
                    <ul>
                        <li><div>대상 회원</div><div>회원명 &middot; 회원번호</div></li>
                        <li><div>현재 상태</div><div className="radius gre">정상</div></li>
                    </ul>
                </section>
                <section className="admin_member_status_content2">
                    <div className="admin_member_status_content2_title">
                        <h3>변경할 계정 상태 <span className="required">*</span></h3>
                    </div>
                    <div className="status_div">
                        <input type="radio" name="status" id="status1" />
                        <label htmlFor="status1" className="status_btn">정상</label>
                        <input type="radio" name="status" id="status2" />
                        <label htmlFor="status2" className="status_btn">이용제한</label>
                        <input type="radio" name="status" id="status3" />
                        <label htmlFor="status3" className="status_btn">일시정지</label>
                    </div>
                </section>
                <section className="admin_member_status_content3">
                    <div className="admin_member_status_content3_title">
                        <h3>변경사유 <span className="required">*</span></h3>
                    </div>
                    <div className="reason_div">
                        <textarea name="status_reason" id="status_reason" cols="30" rows="10"></textarea>
                    </div>
                </section>
                <section className="admin_member_status_content4">
                    <div className="admin_member_status_content4_title">
                        <h3>관리자 확인</h3>
                    </div>
                    <div className="confirm_div">
                        <input type="checkbox" name="confirm" id="confirm" /> <span>회원에게 미치는 영향 및 변경 이력 기록을 확인했습니다.</span>
                    </div>
                    <div className="confirm_info">
                        <p>주의: 이용 제한 시 회원 서비스 이용이 제한됩니다.</p>
                        <span>회복 및 해제는 별도의 정책에 따라 처리합니다.</span>
                    </div>
                </section>
                <section className="admin_member_status_content5">
                    <input type="button" value="취소하기" className="btn cancel_btn"/>
                    <input type="button" value="상태변경" className="btn update_btn"/>
                </section>
            </div>
        </div>
    );
}

export default AdminMemberStatus;