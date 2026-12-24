// [역할] 결제 화면에서 임시 배송지를 입력받습니다.
// [흐름] 입력값을 확인한 뒤 onSave로 현재 주문 화면에만 전달합니다.

import { useState } from 'react';
import search from '../../assets/images/search_icon.svg';
import '../styles/order_add.css';

function OrderPayment_add({ onSave }) {

  // [설명] 입력값 상태 관리

  const [receiver, setReceiver] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [address, setAddress] = useState('');
  const [detailAddress, setDetailAddress] = useState('');
  const [phone, setPhone] = useState('');

  // [설명] 유효성 검사 오류 관리
  const [errors, setErrors] = useState({});


  // [설명] 카카오 주소 검색

  const handleAddressSearch = () => {

    const Postcode = window.kakao?.Postcode || window.daum?.Postcode;
    if (!Postcode) {
      setErrors(prev => ({ ...prev, zipcode: '검색 서비스를 사용할 수 없습니다. 우편번호와 주소를 직접 입력해 주세요.' }));
      return;
    }
    new Postcode({

      oncomplete: function (data) {

        setZipcode(data.zonecode);

        setAddress(
          data.userSelectedType === 'R'
            ? data.roadAddress
            : data.jibunAddress
        );

        // [설명] 상세주소 초기화
        setDetailAddress('');
      }

    }).open();
  };


  // [설명] 유효성 검사

  const errorStyle = {
    color: '#D00000',
    fontSize: '14px'
  };

  const validate = () => {

    const newErrors = {};

    // [설명] 배송지명 검사
    if (!receiver.trim()) {
      newErrors.receiver = '배송지명을 입력하세요.';
    }

    // [설명] 우편번호 검사
    if (!/^\d{5}$/.test(zipcode)) {
      newErrors.zipcode = '우편번호 5자리를 입력하세요.';
    }

    // [설명] 주소 검사
    if (!address.trim()) {
      newErrors.address = '주소를 입력하세요.';
    }

    // [설명] 휴대폰 번호 검사
    if (!phone.trim()) {
      newErrors.phone = '휴대폰 번호를 입력하세요.';
    } else if (!/^010\d{8}$/.test(phone)) {
      newErrors.phone = '올바른 휴대폰 번호를 입력하세요.';
    }

    // [설명] 오류 상태 업데이트
    setErrors(newErrors);

    // [설명] 오류가 없으면 true 반환
    return Object.keys(newErrors).length === 0;
  };


  // [설명] 배송지 저장 함수

  const handleSave = () => {

    // [설명] 유효성 검사 실패 시 함수 종료
    if (!validate()) {
      return;
    }

    onSave({
      label: receiver.trim(),
      address: [zipcode, address.trim(), detailAddress.trim()].filter(Boolean).join(' '),
      phone,
      request: '없음',
    });
  };


  // [설명] 화면 출력

  return (
    <section className="address_add">

      <h2>배송지 추가</h2>

      <div className="address_form">

        {/* [화면] 받는 사람 */}
        <div className="input_group">

          <label htmlFor="receiver">
            받는 사람(배송지 명)
          </label>

          <input
            type="text"
            id="receiver"
            name="receiver"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
          />

          {/* [화면] 배송지명 오류 메시지 */}
          {errors.receiver && (
            <p style={errorStyle}>{errors.receiver}</p>
          )}

        </div>


        {/* [화면] 우편번호 */}
        <div className="input_group">

          <label htmlFor="zipcode">우편번호</label>

          <div className="zipcode_wrap">

            <input
              type="text"
              id="zipcode"
              name="zipcode"
              value={zipcode}
              inputMode="numeric" maxLength={5} onChange={e => setZipcode(e.target.value)}
            />

            <button
              type="button"
              onClick={handleAddressSearch}
            >
              <img src={search} alt="우편번호 검색" />
            </button>

          </div>

          {/* [화면] 우편번호 오류 메시지 */}
          {errors.zipcode && (
            <p style={errorStyle}>{errors.zipcode}</p>
          )}

        </div>


        {/* [화면] 기본 주소 */}
        <div className="input_group">

          <label htmlFor="address">주소</label>

          <input
            type="text"
            id="address"
            name="address"
            value={address}
            placeholder="주소 검색 또는 직접 입력"
            onChange={e => setAddress(e.target.value)}
          />

          {/* [화면] 주소 오류 메시지 */}
          {errors.address && (
            <p style={errorStyle}>{errors.address}</p>
          )}

        </div>


        {/* [화면] 상세 주소 */}
        <div className="input_group">

          <label htmlFor="address_detail">
            상세주소
          </label>

          <input
            type="text"
            id="address_detail"
            name="address_detail"
            value={detailAddress}
            onChange={(e) =>
              setDetailAddress(e.target.value)
            }
            placeholder="건물, 아파트 동/호수 등"
          />

        </div>


        {/* [화면] 휴대폰 번호 */}
        <div className="input_group">

          <label htmlFor="phone">휴대폰 번호</label>

          <input
            type="tel"
            id="phone"
            name="phone"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, ''))
            }
            maxLength={11}
            placeholder="'-'는 제외하고 입력해주세요."
          />

          {/* [화면] 휴대폰 번호 오류 메시지 */}
          {errors.phone && (
            <p style={errorStyle}>{errors.phone}</p>
          )}

        </div>


        {/* [화면] 배송지 추가 버튼 */}
        <button
          type="button"
          className="save_btn"
          onClick={handleSave}
        >
          배송지 추가하기
        </button>

      </div>
    </section>
  );
}

export default OrderPayment_add;