import React from 'react'

function Contents02() {
  return (
    <>
      <section className='section_wrap contents02'>
        <div className='title_wrap'>
          <h2 className='section_title'>지금 세일 중이에요</h2>
          <p className='txt_p'>카테고리별 인기 상품을 지금 가장 합리적인 특가로 만나보세요!</p>
        </div>
        <div className='tab_wrap'>
          <ul className='tab_list'>
            <li className='tab_item beauty on'>뷰티</li>
            <li className='tab_item food'>식품</li>
            <li className='tab_item kitchen'>주방</li>
            <li className='tab_item electronics'>가전</li>
            <li className='tab_item babyproduct'>유아용품</li>
          </ul>
        </div>
        <div className='tab_content'>
          <ul className='product_list'>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
          <div className='button more_btn'>뷰티 전체보기<span></span></div>
        </div>
      </section>
    </>
  )
}

export default Contents02