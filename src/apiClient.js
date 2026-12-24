// [역할] 서버 주소와 응답 대기 시간을 한 곳에서 설정합니다.
// [흐름] 요청을 보내기 직전에 저장된 로그인 토큰을 찾아 요청 헤더에 넣습니다.

import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://localhost:5000',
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