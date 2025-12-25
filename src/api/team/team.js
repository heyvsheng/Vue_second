import request from '@/utils/request.js'

/**
 * 获取队伍列表的服务函数
 * @param {import('../type.js').GetTeamListRequest} params - 查询参数
 * @returns {Promise<import('../type.js').ApiResponse<import('../type.js').TeamListResponse>>} - 返回队伍列表和总数
 */
export const getTeamListService = (params) => {
    return request.get('/team/list', {
        params,
        withCredentials: true
    })
}

/**
 * 创建队伍的服务函数
 * @param {Object} teamData - 队伍信息
 * @returns {Promise<Object>} - 返回创建结果
 */
export const createTeamService = (teamData) => {
    return request.post('/team/add', teamData, {
        withCredentials: true
    })
}

/**
 * 获取队伍详情的服务函数
 * @param {number} teamId - 队伍ID
 * @returns {Promise<Object>} - 返回队伍详情
 */
export const getTeamByIdService = (teamId) => {
    return request.get('/team/get', {
        params: { id: teamId },
        withCredentials: true
    })
}

/**
 * 加入队伍的服务函数
 * @param {Object} params - 加入队伍的参数
 * @param {number} params.teamId - 队伍ID
 * @returns {Promise<Object>} - 返回加入结果
 */
export const joinTeamService = (params) => {
    return request.post('/team/join', params, {
        withCredentials: true
    })
}

/**
 * 获取用户加入的队伍信息接口
 * @param {number} userId - 用户ID
 * @returns {Promise<import('../type.js').ApiResponse<Array<any>>>} - 返回用户加入的队伍列表
 */
export const getUserTeamsService = (userId) => {
    return request.get(`/team/userTeam/${userId}`, {
        withCredentials: true
    })
}