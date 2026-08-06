import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'
});

export function setAuthToken(token) {
    token
	? api.defaults.headers.common.Authorization = `Bearer ${token}`
	: delete api.defaults.headers.common.Authorization;
}

export async function login(username, password) {
    const { data } = await api.post(
	'/auth/token/',
	{ username, password }
    );

    return data;
}

export async function register(payload) {
    const { data } = await api.post(
	'/auth/register/',
	payload
    );

    return data;
}

export async function getMe() {
    const { data } = await api.get('/me/');

    return data;
}

export async function updateProfile(formData) {
    const { data } = await api.patch(
	'/profile/',
	formData,
	{
	    headers: {
		'Content-Type': 'multipart/form-data'
	    }
	}
    );

    return data;
}

export async function listUsers() {
    const { data } = await api.get('/admin/users/');

    return data;
}

export async function getAuthProviders() {
    const { data } = await api.get('/auth/providers/');

    return data;
}
