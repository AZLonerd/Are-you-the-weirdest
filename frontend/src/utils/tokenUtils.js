import { jwtDecode } from "jwt-decode";

function isTokenValid(token) {
    if (!token) return false;
    try {
        const { exp } = jwtDecode(token);
        if (!exp) return false;
        return Date.now() < exp * 1000;
    } catch (e) {
        return false;
    }
}

function getValidAccessToken() {
    const token = localStorage.getItem("accessToken");
    if (!isTokenValid(token)) {
        localStorage.removeItem("accessToken");
        return null;
    }
    return token;
}

function getValidRefreshToken() {
    const token = localStorage.getItem("refreshToken");
    if (!isTokenValid(token)) {
        localStorage.removeItem("refreshToken");
        return null;
    }
    return token;
}

export { isTokenValid, getValidAccessToken, getValidRefreshToken };
