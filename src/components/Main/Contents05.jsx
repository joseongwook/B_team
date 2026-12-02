import React from 'react'
import { Link } from 'react-router'
function Contents05() {
  return (
    <>
      <section className='section_wrap contents05'>
        <article className='best_category_wrap'>
          <div className='category_tab left'>
            <ul className='category_tab_list'>
              <li>
                <Link to='#none'>패션</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>리빙</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>식품</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>디지털</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>모빌리티</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>취미</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>패밀리</Link>
                <span>더보기 +</span>
              </li>
              <li>
                <Link to='#none'>쿠팡로켓</Link>
                <span>더보기 +</span>
              </li>
            </ul>
          </div>
          <div className='category_tab_content'>
            <ul>
              <li></li>
            </ul>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents05