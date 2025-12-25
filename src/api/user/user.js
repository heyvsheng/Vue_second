import request from '@/utils/request.js'

/**
 * 注册接口
 * @param {import('../type.js').UserRegisterRequest} params - 注册参数
 * @returns {Promise<import('../type.js').ApiResponse<string>>} - 返回token
 */
export const userRegisterService = ({ userAccount, userPassword, checkPassword, userRole }) => {
    return request.post('/user/register', {
        userAccount,
        userPassword,
        checkPassword,
        userRole
    })
}

/**
 * 登录接口
 * @param {import('../type.js').UserLoginRequest} params - 登录参数
 * @returns {Promise<import('../type.js').ApiResponse<string>>} - 返回token
 */
export const loginService = ({ userAccount, userPassword }) => {
    return request.post('/user/login', {
        userAccount,
        userPassword
    })
}

/**
 * 退出登录接口
 * @returns {Promise<import('../type.js').ApiResponse>} - 返回结果
 */
export const logoutService = () => {
    return request.post('/user/logout')
}

/**
 * 匹配用户接口
 * @param {import('../type.js').GetMatchUserRequest} params - 匹配参数
 * @returns {Promise<import('../type.js').ApiResponse<import('../type.js').MatchUserList>>} - 返回匹配用户列表
 */
export const getMatchUserService = ({ matchNum }) => {
    return request.get('/user/match', {
        params: {
            num: matchNum // 修复参数名，后端期望的参数名是'num'
        }
    })
}

/**
 * 获取用户信息接口
 * @param {number} id - 用户ID，0表示当前登录用户
 * @returns {Promise<import('../type.js').ApiResponse<import('../type.js').UserInfo>>} - 返回用户信息
 */
export const getUserInfoService = (id) => {
    return request.get(`/user/${id}`)
}

/**
 * 添加好友接口
 * @param {number} userId - 要添加的好友ID
 * @returns {Promise<import('../type.js').ApiResponse<boolean>>} - 返回添加结果
 */
export const addFriendService = (userId) => {
    return request.post(`/friend/add/${userId}`, {}, {
        withCredentials: true
    })
}



/**
 * 删除好友接口
 * @param {number} userId - 要删除的好友ID
 * @returns {Promise<import('../type.js').ApiResponse<boolean>>} - 返回删除结果
 */
export const deleteFriendService = (userId) => {
    return request.post(`/friend/delete/${userId}`, {}, {
        withCredentials: true
    })
}

