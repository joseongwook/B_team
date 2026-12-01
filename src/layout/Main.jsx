import React from 'react'
import MainSlide from '../components/Main/MainSlide'
import Contents01 from '../components/Main/Contents01'
import Contents02 from '../components/Main/Contents02'
import Contents03 from '../components/Main/Contents03'
function Main() {
  return (
    <>
      <main>
        <MainSlide/>
        <Contents01/>
        <Contents02/>
        <Contents03/>
      </main>
    </>
  )
}

export default Main