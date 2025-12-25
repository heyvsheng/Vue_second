<template>
    <div class="team-detail">
        <el-container>
            <el-main>
                <div class="back-button-container">
                    <el-button type="primary" plain @click="goBack" :icon="Back">
                        返回
                    </el-button>
                </div>
                <div v-if="isLoading" class="loading-container">
                    <el-skeleton :rows="8" animated />
                </div>
                <div v-else-if="teamData" class="team-info">
                    <el-card shadow="hover">
                        <template #header>
                            <div class="card-header">
                                <h2>{{ teamData.name }}</h2>
                                <el-tag :type="teamData.status === 0 ? 'success' : 'info'">
                                    {{ teamData.status === 0 ? '公开' : '私有' }}
                                </el-tag>
                            </div>
                        </template>

                        <div class="team-content">
                            <div class="team-avatar">
                                <img v-if="teamData.avatar" :src="teamData.avatar" alt="队伍头像" />
                                <div v-else class="default-avatar">
                                    <el-icon>
                                        <User />
                                    </el-icon>
                                </div>
                            </div>

                            <div class="team-details">
                                <el-descriptions :column="2" border>
                                    <el-descriptions-item label="队伍描述">{{ teamData.description }}</el-descriptions-item>
                                    <el-descriptions-item label="创建人">{{ teamData.userId }}</el-descriptions-item>
                                    <el-descriptions-item label="最大人数">{{ teamData.maxNum }}</el-descriptions-item>
                                    <el-descriptions-item label="当前人数">{{ teamData.currentNum }}</el-descriptions-item>
                                    <el-descriptions-item label="过期时间" :span="2">
                                        {{ formatDate(teamData.expireTime) }}
                                    </el-descriptions-item>
                                    <el-descriptions-item label="创建时间" :span="2">
                                        {{ formatDate(teamData.createTime) }}
                                    </el-descriptions-item>
                                </el-descriptions>
                            </div>
                        </div>
                    </el-card>

                    <div class="team-actions">
                        <el-button type="primary" size="large" @click="joinTeam">
                            加入队伍
                        </el-button>
                    </div>
                </div>
                <div v-else class="error-container">
                    <el-empty description="队伍不存在或已删除" />
                </div>
            </el-main>
        </el-container>
    </div>
</template>

<script setup name="TeamDetail">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElSkeleton, ElTag, ElCard, ElDescriptions, ElButton, ElEmpty } from 'element-plus'
import { User, Back } from '@element-plus/icons-vue'
import { useTeamStore } from '@/stores/modules/team.js'

// 初始化路由和store
const route = useRoute()
const router = useRouter()
const teamStore = useTeamStore()

// 状态管理
const isLoading = ref(true)
const teamData = ref(null)

// 获取队伍ID
const teamId = ref(route.params.id)

// 返回上一页
const goBack = () => {
    router.back()
}

// 格式化日期
const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    })
}

// 获取队伍详情
const getTeamDetail = async () => {
    if (!teamId.value) {
        ElMessage.error('队伍ID不能为空')
        router.push('/match')
        return
    }

    try {
        isLoading.value = true
        const response = await teamStore.getTeamById(teamId.value)
        console.log(response)
        if (response.code === 0 || response.success) {
            teamData.value = response.data
        } else {
            ElMessage.error(`获取队伍详情失败: ${response.message || '服务器错误'}`)
        }
    } catch (error) {
        console.error('获取队伍详情失败:', error)
        ElMessage.error(`获取队伍详情失败: ${error.message || '网络错误'}`)
    } finally {
        isLoading.value = false
    }
}

// 加入队伍
const joinTeam = async () => {
    if (!teamData.value) return

    try {
        const response = await teamStore.joinTeam({ teamId: teamId.value })
        if (response.code === 0 || response.success) {
            ElMessage.success('加入队伍成功')
            // 可以选择跳转到队伍列表或刷新页面
            router.push('/match')
        } else {
            ElMessage.error(`加入队伍失败: ${response.message || '服务器错误'}`)
        }
    } catch (error) {
        console.error('加入队伍失败:', error)
        ElMessage.error(`加入队伍失败: ${error.message || '网络错误'}`)
    }
}

// 页面挂载时获取队伍详情
onMounted(() => {
    getTeamDetail()
})
</script>

<style scoped>
.team-detail {
    min-height: 100vh;
    background-color: #f0f2f5;
}

.back-button-container {
    margin: 20px;
    text-align: left;
}

.loading-container {
    margin: 20px;
}

.team-info {
    margin: 20px;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.team-content {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
}

.team-avatar {
    width: 120px;
    height: 120px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
}

.team-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.default-avatar {
    width: 100%;
    height: 100%;
    background-color: #e6f7ff;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 48px;
    color: #1890ff;
}

.team-details {
    flex: 1;
}

.team-actions {
    margin-top: 20px;
    text-align: center;
}

.error-container {
    margin: 50px 20px;
}
</style>