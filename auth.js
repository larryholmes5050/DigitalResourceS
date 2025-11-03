const TOKEN_KEY = 'dr_auth_token'
export function saveToken(token){ localStorage.setItem(TOKEN_KEY, token) }
export function getToken(){ return localStorage.getItem(TOKEN_KEY) }
export function clearToken(){ localStorage.removeItem(TOKEN_KEY) }
export function isAuthenticated(){ return !!getToken() }
