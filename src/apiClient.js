// [역할] 서버 주소와 응답 대기 시간을 한 곳에서 설정합니다.
// [흐름] 요청을 보내기 직전에 저장된 로그인 토큰을 찾아 요청 헤더에 넣습니다.

import axios from 'axios';

const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

const apiClient = axios.create({
    baseURL: isLocal ? 'http://localhost:5000' : 'https://port-0-coupangdatabase-my8b1r176661a966.sel3.cloudtype.app/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('jwtToken') || localStorage.getItem('jwtToken');
    if (token && config.url !== '/api/member/login') {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;
