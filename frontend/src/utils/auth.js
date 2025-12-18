import { jwtDecode } from 'jwt-decode';

export const isTokenValid = (token) => {
    if (!token) return false;
    
    try {
        const decoded = jwtDecode(token);
        return decoded.exp * 1000 > Date.now();
    } catch (error) {
        return false;
    }
};

export const isAdmin = () => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    
    try {
        const decoded = jwtDecode(token);
        return decoded.isAdmin === true;
    } catch (error) {
        return false;
    }
};

export const getUser = () => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    try {
        const decoded = jwtDecode(token);
        return {
            id: decoded.userId || decoded.id,
            username: decoded.username,
            isAdmin: decoded.isAdmin || false,
        };
    } catch (error) {
        return null;
    }
};