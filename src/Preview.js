// [역할] 회원가입 완료 화면만 따로 확인하는 예시입니다.
// [흐름] 실제 주소와 화면의 연결은 App.js에서 관리합니다.

import React from 'react';
import SignUpComplete from './components/Sub_SignUpComplete/SignUpComplete';

export default function Preview() {
  return (
    <>
      <SignUpComplete />
    </>
  );
}