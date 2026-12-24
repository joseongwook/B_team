// [역할] 인기 특가 페이지의 제목을 표시합니다.
// [흐름] 현재는 제목 영역만 있고 상품 목록은 연결되지 않았습니다.

import React from 'react'
import '../styles/bestsale.css'
function BestSale() {
  return (
    <>
      <section className='section_wrap best_sale'>
        <article className='title_wrap'>
          <h2 className='section_title'>인기 특가</h2>
          <p className='txt_p'></p>
        </article>
      </section>
    </>
  )
}

export default BestSale