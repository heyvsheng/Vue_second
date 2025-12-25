import { defineStore } from "pinia";
import { ref } from "vue";
import { getTeamListService, createTeamService, getTeamByIdService, joinTeamService, getUserTeamsService } from '@/api/team/team.js';

// 团队模块
export const useTeamStore = defineStore('team', () => {
    const teamList = ref([]);
    const userTeams = ref([]);
    const total = ref(0);
    const isLoading = ref(false);
    const error = ref(null);

    // 获取团队列表
    const getTeamList = async (params) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await getTeamListService(params);
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '获取团队列表失败';
            console.error('获取团队列表异常:', err);
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 创建团队
    const createTeam = async (teamData) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await createTeamService(teamData);
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '创建团队失败';
            console.error('创建团队异常:', err);
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 获取团队详情
    const getTeamById = async (teamId) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await getTeamByIdService(teamId);
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '获取团队详情失败';
            console.error('获取团队详情异常:', err);
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 加入团队
    const joinTeam = async (params) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await joinTeamService(params);
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '加入团队失败';
            console.error('加入团队异常:', err);
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    // 获取用户加入的团队
    const getUserTeams = async (userId) => {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await getUserTeamsService(userId);
            return response;
        } catch (err) {
            error.value = err instanceof Error ? err.message : '获取用户团队失败';
            console.error('获取用户团队异常:', err);
            console.error('错误详情:', err.message);
            console.error('错误堆栈:', err.stack);
            throw err;
        } finally {
            isLoading.value = false;
        }
    };

    return {
        teamList,
        userTeams,
        total,
        isLoading,
        error,
        getTeamList,
        createTeam,
        getTeamById,
        joinTeam,
        getUserTeams
    };
});