export function normalizeSession(data) {
    const user = data?.user ?? data?.session?.user ?? data;

    return {
        isLoggedIn: Boolean(data?.isLoggedIn ?? user?.loggedIn),
        adminYn: Boolean(data?.adminYn ?? user?.adminYn),
        user,
    };
}
