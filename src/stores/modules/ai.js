import { defineStore } from "pinia";
import { ref } from "vue";
import { getAIAnswerService, streamAIAnswerService } from '@/api/ai/ai.js';

// AI模块
export const useAiStore = defineStore('ai', () => {
    const answer = ref('');
    const isLoading = ref(false);
    const error = ref(null);
    const isStreaming = ref(false);

    // 获取AI回答（同步）
    const getAIAnswer = async (params) => {
        isLoading.value = true;
        error.value = null;
        try {
            console.log('开始调用AI回答API，参数:', JSON.stringify(params));
            const response = await getAIAnswerService(params);

            answer.value = response;

            console.log('最终设置的answer:', answer.value);
            return answer.value;
        } catch (err) {
            console.error('获取AI回答失败:', err);
            console.error('错误详情:', err.message);
            console.error('错误堆栈:', err.stack);
            error.value = err instanceof Error ? err.message : '获取AI回答失败';
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 获取AI回答（流式）
    const getAIStreamAnswer = async (params) => {
        isStreaming.value = true;
        error.value = null;
        try {
            const response = await streamAIAnswerService(params);
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '获取AI流式回答失败';
            throw err;
        } finally {
            isStreaming.value = false;
        }
    };

    // 清除回答
    const clearAnswer = () => {
        answer.value = '';
    };

    return {
        answer,
        isLoading,
        error,
        isStreaming,
        getAIAnswer,
        getAIStreamAnswer,
        clearAnswer
    };
});