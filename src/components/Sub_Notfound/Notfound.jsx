// [역할] 등록되지 않은 주소로 들어왔을 때 안내합니다.
// [흐름] 다른 경로와 일치하지 않으면 라우터가 이 화면을 선택합니다.

import React from 'react'
import '../styles/notfound.css'
import Error from '../images/sub_notfound/error_icon.png'
function Notfound() {
  return (
    <>
      <article className='wrap'>
        <img src={Error} alt="에러이미지" />
        <h2>Notfound</h2>
        <p>404 ERROR</p>
        <p>요청하신 페이지를 찾을 수 없습니다.</p>
      </article>
    </>
  )
}

export default Notfound