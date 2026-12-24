// [역할] 서비스와 고객 지원 메뉴를 모아 보여 줍니다.
// [흐름] 각 메뉴에 아이콘과 안내 문구를 함께 배치합니다.

import React from 'react'
import CsCenter from '../../assets/images/service_icon01.png'
import ExChange from '../../assets/images/service_icon02.png'
import CouPay from '../../assets/images/service_icon03.png'
import RocKet from '../../assets/images/service_icon04.png'
function Contents07() {
  return (
    <>
      <section className='section_wrap contents07'>
        <article className='title_wrap'>
          <h2 className='section_title'>서비스 및 지원</h2>
          <p className='txt_p'>이용 중 궁금한 점이 있으시거나<br className='pc_hidden display_show_768'/> 도움이 필요하신가요?</p>
        </article>
        <article className='service_wrap'>
          <div className='service_box cscenter_box'>
            <div className='img_box'>
              <img src={CsCenter} alt='고객지원센터'/>
            </div>
            <div className='text_box'>
              <p className='txt_p'>
                쿠팡 고객지원센터
                <span className='txt_span'>
                  365일 전화 상담(1577-7011) 및 FAQ,<br/>
                  이메일을 통해 궁금한 점을 신속히 해결해 드립니다.
                </span>
              </p>
              <div className='button more_btn'>자세히 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
            </div>
          </div>
          <div className='service_box coupay_box'>
            <div className='img_box'>
              <img src={ExChange} alt='쿠페이 결제지원'/>
            </div>
            <div className='text_box'>
              <p className='txt_p'>
                교환/반품 안내
                <span className='txt_span'>
                  와우회원 무료 교환/반품 혜택 및 제품 수령 후<br/>
                  30일 이내 간편 교환/반품 정책을 안내해 드립니다.
                </span>
              </p>
              <div className='button more_btn'>자세히 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
            </div>
          </div>
          <div className='service_box rocket_box'>
            <div className='img_box'>
              <img src={CouPay} alt='고객지원센터'/>
            </div>
            <div className='text_box'>
              <p className='txt_p'>
                쿠페이 & 결제 지원
                <span className='txt_span'>
                  쿠페이 머니로 결제하고 최대 1% 캐시 적립과 <br/>
                  30% 소득공제 혜택을 받아보세요.(회원 첫달 5% 적립)
                </span>
              </p>
              <div className='button more_btn'>자세히 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
            </div>
          </div>
          <div className='service_box exchange_box'>
            <div className='img_box'>
              <img src={RocKet} alt='교환반품안내'/>
            </div>
            <div className='text_box'>
              <p className='txt_p'>
                쿠팡 고객지원센터
                <span className='txt_span'>
                  365일 휴일 없는 로켓배송과 로켓프레시, <br/>
                  로켓직구 등 쿠팡의 핵심 서비스를 안내해 드립니다.
                </span>
              </p>
              <div className='button more_btn'>자세히 보기 <i className='fa-solid fa-chevron-right right_arrow'></i></div>
            </div>
          </div>
        </article>
      </section>
    </>
  )
}

export default Contents07