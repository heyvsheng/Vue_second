import request from '@/utils/request.js'

/**
 * 同步获取AI回答
 * @param {Object} params - 参数对象
 * @param {string} params.question - 问题内容
 * @returns {Promise<any>} - 返回AI回答
 */
export const getAIAnswerService = async ({ question }) => {
    return request.post('/deepSeek/ask', {
        question
    }, {
        withCredentials: true,
        timeout: 60000
    })
}

/**
 * 流式获取AI回答
 * @param {Object} params - 参数对象
 * @param {string} params.question - 问题内容
 * @returns {Promise<any>} - 返回流式响应
 */
export const streamAIAnswerService = async ({ question }) => {
    return request.get('/deepSeek/stream', {
        params: {
            question
        },
        responseType: 'stream',
        withCredentials: true,
        timeout: 60000
    })
}