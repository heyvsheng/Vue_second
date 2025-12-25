import request from '@/utils/request.js'

/**
 * 同步获取AI回答
 * @param {import('../type.js').AiAskRequest} params - 问题参数
 * @returns {Promise<import('../type.js').ApiResponse<import('../type.js').AiAskResponse>>} - 返回AI回答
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
 * @param {import('../type.js').AiStreamRequest} params - 问题参数
 * @returns {Promise<import('axios').AxiosResponse<ReadableStream>>} - 返回流式响应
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