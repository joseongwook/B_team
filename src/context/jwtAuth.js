// [역할] 로그인 응답을 같은 형식으로 맞추고 토큰을 관리합니다.
// [흐름] 로그인 유지 여부에 따라 브라우저를 닫아도 남는 저장소와 탭 전용 저장소를 구분합니다.

import apiClient from '../apiClient';

const TOKEN_KEY = 'jwtToken';

function toBoolean(value) {
    if (typeof value === 'string') {
        return ['1', 'true', 'y', 'yes'].includes(value.trim().toLowerCase());
    }

    return value === true || value === 1;
}

export function normalizeAuth(data) {
    const user = data?.user ?? data;

    return {
        isLoggedIn: toBoolean(data?.isLoggedIn ?? user?.loggedIn),
        adminYn: toBoolean(data?.adminYn ?? user?.adminYn),
        user,
    };
}

export async function loginWithCredentials(credentials, remember = false) {
    const response = await apiClient.post('/api/member/login', credentials);
    if (!response.data?.token) {
        throw new Error('로그인 응답에 인증 토큰이 없습니다.');
    }
    clearAuthToken();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(TOKEN_KEY, response.data.token);
    return normalizeAuth(response.data);
}

export async function fetchCurrentUser() {
    const response = await apiClient.get('/api/member/me');
    return normalizeAuth(response.data);
}

export function clearAuthToken() {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
}
