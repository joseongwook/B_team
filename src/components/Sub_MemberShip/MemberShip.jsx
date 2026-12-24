// [역할] 와우 멤버십 안내 페이지의 제목을 표시합니다.
// [흐름] 현재는 제목 영역만 있고 상세 혜택은 연결되지 않았습니다.

import React from 'react'
import '../styles/membership.css'
function MemberShip() {
  return (
    <>
      <section className='section_wrap membership'>
        <article className='title_wrap'>
          <h2 className='section_title'>와우 맴버십 혜택</h2>
          <p className='txt_p'></p>
        </article>
      </section>
    </>
  )
}

export default MemberShip