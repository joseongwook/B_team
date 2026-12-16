import apiClient from '../apiClient';

function toBoolean(value) {
    if (typeof value === 'string') {
        return ['1', 'true', 'y', 'yes'].includes(value.trim().toLowerCase());
    }

    return value === true || value === 1;
}

export function normalizeSession(data) {
    const user = data?.user ?? data?.session?.user ?? data;

    return {
        isLoggedIn: toBoolean(data?.isLoggedIn ?? user?.loggedIn),
        adminYn: toBoolean(data?.adminYn ?? user?.adminYn),
        user,
    };
}

export async function loginWithCredentials(credentials) {
    const response = await apiClient.post('/api/member/login', credentials, { withCredentials: true });
    const result = Array.isArray(response.data) ? response.data[0]?.result : response.data?.result;

    return result === undefined || ['1', 'true'].includes(String(result).toLowerCase());
}

export async function fetchSession() {
    const response = await apiClient.get('/api/member/getSession', { withCredentials: true });
    return normalizeSession(response.data);
}
