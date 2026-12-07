import { auth } from './api';

const login = async (email, password) => {
  try {
    const response = await auth.post('/token?grant_type=password', {
      email,
      password
    });
    return { success: true, data: response.data };
    } catch (error) {
    console.log('LOGIN ERROR:', error.response?.status, error.response?.data || error.message);
    return { success: false, message: error.response?.data?.msg || 'Invalid email or password.' };
  }
};

const register = async (name, email, password) => {
  try {
    const response = await auth.post('/signup', {
      email,
      password,
      data:{name}
    });

    console.log('REGISTER RESPONSE:', response.data);

    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, message: 'Registration failed.' };
  }
};


const logout = async () => {
  try {
    await auth.post('/logout');
    return { success: true };
  } catch (error) {
    return { success: false, message: 'Logout failed.' };
  }
};

export const authApi = {
    login,
    register,
    logout
}