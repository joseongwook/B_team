// [역할] 내일 배송과 직접 지정한 날짜 중 하나를 선택합니다.
// [흐름] 달력에서 날짜를 고르면 배송 방식도 날짜 지정으로 바뀝니다.

import React, { useState } from 'react';

// [설명] 달력 라이브러리
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

// [설명] 날짜 계산 및 형식 변환
import { format, addDays } from 'date-fns';

// [설명] 한국어 설정
import { ko } from 'date-fns/locale';

import './deliverydate.css';

function DeliveryDate() {

  // [설명] 내일 날짜 계산
  const tomorrow = addDays(new Date(), 1);

  // [설명] 선택한 배송 날짜
  const [selectedDate, setSelectedDate] = useState(tomorrow);

  // [설명] 달력 열림 여부
  const [isOpen, setIsOpen] = useState(false);

  // [설명] 배송 옵션 선택
  const [deliveryType, setDeliveryType] = useState('tomorrow');

  // [설명] 날짜 선택 함수
  const handleDateChange = (date) => {
    if (!date) return;

    setSelectedDate(date);
    setDeliveryType('other');
    setIsOpen(false);
  };

  return (
    <div className="delivery_date">

      <h3>배송 1건 중 1</h3>

      <div className="delivery_options">

        {/* [화면] 내일 도착 */}
        <label>
          <input type="radio" name="delivery" checked={deliveryType === 'tomorrow'} onChange={() => {
              setDeliveryType('tomorrow');
              setSelectedDate(tomorrow);
              setIsOpen(false);
            }}
          />

          <span>
            내일 {format(tomorrow, '(EEE) M/d', { locale: ko })}
            {' '}도착 예정
          </span>
        </label>

        {/* [화면] 다른 도착일 */}
        <div className="other_date">

          <label>
            <input type="radio" name="delivery" checked={deliveryType === 'other'} onChange={() => setIsOpen(true)}/>

            <span>
              {deliveryType === 'other' ? format(selectedDate, '(EEE) M/d', { locale: ko })+ ' 도착 예정': '다른 도착일'}
            </span>
          </label>

          {/* [화면] 달력 아이콘 */}
          <button type="button" className="calendar_btn" aria-label="배송 날짜 선택" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
            <i className="fa-regular fa-calendar-days"></i>
          </button>

          {/* [화면] 달력 */}
          {isOpen && (
            <div className="calendar_popup">
              <DatePicker selected={selectedDate} onChange={handleDateChange} locale={ko} minDate={tomorrow} maxDate={addDays(tomorrow, 30)} dateFormat="yyyy년 MM월 dd일" inline/>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default DeliveryDate;