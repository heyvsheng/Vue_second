import { defineStore } from "pinia";
import { ref } from "vue";
import { userRegisterService, loginService, logoutService, getUserInfoService, addFriendService, deleteFriendService } from '@/api/user/user.js';

//用户模块 token setToken getToken removeToken
export const useUserStore = defineStore('user', () => {
    const token = ref('');
    const userInfo = ref(null);
    const isLoading = ref(false);
    const error = ref(null);
    const isFriend = ref(false);

    const setToken = (newToken) => {
        token.value = newToken;

    };

    const removeToken = () => {
        token.value = '';
        userInfo.value = null;
        error.value = null;
    };

    const getToken = () => {
        console.log('获取token，当前值:', token.value, '类型:', typeof token.value);
        return token.value;
    };

    // 注册
    const register = async (params) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await userRegisterService(params);
            if (response.code === 0 && response.data) {
                const tokenValue = response.data;
                setToken(tokenValue);
            }
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '注册失败';
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 登录
    const login = async (params) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await loginService(params);
        
            let tokenValue = response.data;
                setToken(tokenValue);
                console.log('token已设置到store:', tokenValue);
                
                // 登录成功后获取用户信息
                await getUserInfo();
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '登录失败';
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 退出登录
    const logout = async () => {
        try {
            await logoutService();
        } finally {
            removeToken();
        }
    };

    // 获取用户信息
    const getUserInfo = async () => {
        if (!token.value) return null;

        isLoading.value = true;
        error.value = null;
        try {
            const response = await getUserInfoService(0); // 0表示当前登录用户
            if (response.code === 0 && response.data) {
                userInfo.value = response.data;
            }
            return userInfo.value;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '获取用户信息失败';
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 添加好友
    const addFriend = async (userId) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await addFriendService(userId);
            if (response.code === 0) {
                isFriend.value = true;
            }
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '添加好友失败';
            throw err;
        } finally {
            isLoading.value = false;
        }
    };



    // 删除好友
    const deleteFriend = async (userId) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await deleteFriendService(userId);
            if (response.code === 0) {
                isFriend.value = false;
            }
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '删除好友失败';
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        token,
        userInfo,
        isLoading,
        error,
        isFriend,
        setToken,
        getToken,
        removeToken,
        register,
        login,
        logout,
        getUserInfo,
        addFriend,
        deleteFriend
    };
},
    //希望他是持久化的，就要传递第三个参数
    {
        persist: {
            key: 'user-store',
            storage: localStorage,
            paths: ['token', 'userInfo']
        }
    })