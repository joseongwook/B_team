import React from 'react';

function AdminNav() {
    return (
        <>
            <div>
                <h2 className="menuTitle">관리자메뉴</h2>
                <ul>
                    <li><div className="square">1</div>대시보드</li>
                    <li><div className="square">2</div>상품관리</li>
                    <li><div className="square">3</div>회원관리</li>
                </ul>
                <div className="quickNav">
                    상품등록
                </div>
            </div>
        </>
    );
}

export default AdminNav;