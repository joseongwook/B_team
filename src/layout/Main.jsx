import React from 'react'
import MainSlide from '../components/Main/MainSlide';
import Contents01 from '../components/Main/Contents01';
import Contents02 from '../components/Main/Contents02';
import Contents03 from '../components/Main/Contents03';
import Banner01 from '../components/Main/Banner01';
import Banner02 from '../components/Main/Banner02';
import Contents04 from '../components/Main/Contents04';
import Contents05 from '../components/Main/Contents05';
import Contents06 from '../components/Main/Contents06';
import Contents07 from '../components/Main/Contents07';

function Main() {
  return (
    <>
      <main>
        <MainSlide/>
        <Contents01/>
        <Contents02/>
        <Contents03/>
        <Banner01/>
        <Contents04/>
        <Contents05/>
        <Banner02/>
        <Contents06/>
        <Contents07/>
      </main>
    </>
  )
}

export default Main