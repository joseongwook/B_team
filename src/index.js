// [역할] 브라우저에서 React를 시작합니다.
// [흐름] HTML의 root 요소에 App을 연결하고 개발 중에는 StrictMode로 부작용을 점검합니다.

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import '@fortawesome/fontawesome-free/css/all.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);