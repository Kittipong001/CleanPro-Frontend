import { createContext, useState, useEffect, useContext } from 'react';
import { useCookies } from 'react-cookie';
import api from '../services/api'; // Adjust path if needed

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [cookies, setCookie, removeCookie] = useCookies(['token', 'user']);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = () => {
            if (cookies.user && cookies.token) {
                setUser(cookies.user);
            }
            setLoading(false);
        };
        checkUser();
    }, [cookies]);

    const login = (userData, token) => {
        setCookie('token', token, { path: '/' });
        setCookie('user', userData, { path: '/' });
        setUser(userData);
    };

    const logout = () => {
        removeCookie('token', { path: '/' });
        removeCookie('user', { path: '/' });
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
