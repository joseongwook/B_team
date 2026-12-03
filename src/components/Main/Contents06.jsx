import React from 'react'
import GradientGreen from '../images/main/bg_join_member_green.png';
import GradientBlue from '../images/main/bg_join_member_blue.png';
import MemberIconG from '../../assets/images/member_icon.svg';
import MemberIconM from '../../assets/images/wowmember_icon.svg';
function Contents06() {
  return (
    <>
      <section className='section_wrap contents06'>
        <article className='title_wrap'>
          <h2 className='section_title'>쿠팡 회원가입하고 다양한 혜택을 만나보세요!</h2>
          <p className='txt_p'>첫 구매 웰컴 쿠폰부터 로켓배송 무료체험까지 지금 바로 시작하세요.</p>
        </article>
        <article className='join_coupang_wrap'>
          <div className='join_member generalmember left'>
            <div className='img_box'>
              <img src={GradientGreen} alt=''/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>쿠팡 일반 회원</span>
                  쇼핑의 시작을 더 간편하게
                  <span className='txt_span bottom'>무료 회원가입으로 맞춤 상품 추천, 간편결제,<br/>실시간 배송 조회를 시작해 보세요.</span>
                </p>
                <div className='button more_btn'>가입하기</div>
              </div>
            </div>
            <div className='icon_box'>
              <img src={MemberIconG} alt='일반회원'/>
            </div>
          </div>
          <div className='join_member wowmember right'>
            <div className='img_box'>
              <img src={GradientBlue} alt=''/>
              <div className='text_box'>
                <p className='txt_p'>
                  <span className='txt_span top'>와우 멤버십</span>
                  무료 배송부터 와우 전용 혜택까지
                  <span className='txt_span bottom'>로켓배송 무료배송·무료반품, 쿠팡플레이,<br/>와우 전용 할인을 한 번에 누려보세요.</span>
                </p>
                <div className='button more_btn'>자세히보기</div>
              </div>
            </div>
            <div className='icon_box'>
              <img src={MemberIconM} alt='일반회원'/>
            </div>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents06