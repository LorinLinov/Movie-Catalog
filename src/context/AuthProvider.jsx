import useSecureState from '../hooks/useSecureState';
import AuthContext from './AuthContext';
import { authApi } from '../api/authApi';

export function AuthProvider({ children }) {
    const [user, setUser] = useSecureState("auth", null);


    const login = async (email, password) => {
        if (!email.trim() || !password.trim()) {
            return { success: false, message: 'Please fill in email and password.' };
        }

        try {
            const response = await authApi.login(email, password);
            if (!response.success) {
                return { success: false, message: response.message };
            }

            setUser(response.data.user ?? response.data);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    const register = async (name, email, password) => {
        if (!name.trim() || !email.trim() || !password.trim()) {
            return { success: false, message: 'Please fill in all fields.' };
        }

        try {
            const response = await authApi.register(name, email, password);
            setUser(response.data.user ?? response.data);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    const logout = async () => {
        await authApi.logout();
        setUser(null);
    };

    const isLoading = user === null && !useSecureState.isReady;

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}