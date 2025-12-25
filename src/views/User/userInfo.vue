<template>
  <div class="user-center">
    <!-- 返回按钮 -->
    <div class="back-button-container">
      <el-button type="success" plain @click="goBack" :icon="Back">
        返回
      </el-button>
    </div>
    <!-- 用户基本信息区域 -->
    <el-card class="user-header-card">
      <div class="user-header">
        <div class="user-avatar">
          <el-image :src="userInfo.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
            fit="cover" style="width: 80px; height: 80px; border-radius: 50%" />
        </div>
        <div class="user-basic-info">
          <h2 class="user-name">{{ userInfo.username || '未知用户' }}</h2>
          <div class="user-tags">
          </div>
          <div class="user-meta">
            <span class="meta-item">账号: {{ userInfo.userAccount || '未知' }}</span>
            <span class="meta-item">角色: {{ userInfo.userRole || '伙伴' }}</span>
            <span class="meta-item">加入时间: {{ formatDate(userInfo.createTime) || '未知' }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 个人信息与能力图区域 -->
      <div class="left-section">
        <!-- 个人信息卡片 -->
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <span>个人信息</span>
            </div>
          </template>
          <div class="info-content">
            <div class="info-item">
              <span class="info-label">性别:</span>
              <span class="info-value">{{ userInfo.gender || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">简介:</span>
              <span class="info-value">{{ userInfo.introduction || '暂无简介' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">电话号码:</span>
              <span class="info-value">{{ userInfo.phone || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">政治面貌:</span>
              <span class="info-value">{{ userInfo.politicalStatus || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">标签:</span>
              <div class="info-tags">
                <el-tag v-for="(tag, index) in userTags" :key="index" size="small">
                  {{ tag }}
                </el-tag>
              </div>
            </div>
            <div class="info-item">
              <span class="info-label">角色:</span>
              <span class="info-value">{{ userInfo.userRole || '伙伴' }}</span>
            </div>
          </div>
        </el-card>

        <!-- 用户综合能力图 -->
        <el-card class="ability-card">
          <template #header>
            <div class="card-header">
              <span>用户综合能力图</span>
              <span class="software-tag">A Software</span>
            </div>
          </template>
          <div id="abilityChart" class="ability-chart"></div>
        </el-card>

        <!-- 功能按钮区域 -->
        <div class="action-buttons">
          <el-button type="primary" class="action-btn add-message-btn">
            <el-icon>
              <ChatDotRound />
            </el-icon> 增加留言
          </el-button>
          <el-button v-if="userStore.isFriend" type="danger" class="action-btn delete-friend-btn"
            @click="handleDeleteFriend">
            <el-icon>
              <Delete />
            </el-icon> 删除好友
          </el-button>
          <el-button v-else type="success" class="action-btn add-friend-btn" @click="handleAddFriend">
            <el-icon>
              <Plus />
            </el-icon> 添加好友
          </el-button>
        </div>
      </div>

      <!-- 加入的队伍区域 -->
      <div class="right-section">
        <el-card class="teams-card">
          <template #header>
            <div class="card-header">
              <span>加入的队伍</span>
            </div>
          </template>
          <div class="teams-list">
            <div v-for="(team, index) in teamStore.userTeams" :key="index" class="team-item">
              <div class="team-avatar">
                <el-icon>
                  <Avatar />
                </el-icon>
              </div>
              <div class="team-info">
                <div class="team-name">{{ team.name || '未知队伍' }}</div>
                <div class="team-description">{{ team.description || '' }}</div>
              </div>
            </div>
            <div v-if="!teamStore.userTeams.length" class="no-teams">
              暂无加入的队伍
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup name="UserCenter">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getUserInfoService } from '@/api/user/user'
import { useTeamStore } from '@/stores/modules/team.js'
import { useUserStore } from '@/stores/modules/user.js'
import * as echarts from 'echarts'
import { ChatDotRound, Delete, Avatar, Back, Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()

// 响应式数据

// 返回上一页
const goBack = () => {
  router.back()
}
const userId = ref(route.query.userId || 1) // 从路由参数获取用户ID，默认1
const userInfo = ref({})
const loading = ref(false)

// 初始化团队store
const teamStore = useTeamStore()

// 初始化用户store
const userStore = useUserStore()

console.log('初始化时的userId:', userId.value)

// 计算用户标签
const userTags = computed(() => {
  console.log('当前userInfo.tags:', userInfo.value.tags)
  // 从用户信息中获取tags数据
  let tagsData = userInfo.value.tags

  // 如果tagsData不存在，使用默认标签
  if (!tagsData) {
    return ['黑龙江', '28', '大学生', '志愿时长100h+']
  }

  // 处理字符串类型的tags
  if (typeof tagsData === 'string') {
    // 移除可能存在的方括号
    tagsData = tagsData.replace(/^\[|\]$/g, '')
    // 移除可能存在的引号
    tagsData = tagsData.replace(/"/g, '')
    // 按逗号分隔并去除首尾空格
    return tagsData.split(',').map(item => item.trim())
  }

  // 处理数组类型的tags
  if (Array.isArray(tagsData)) {
    return tagsData.flatMap(tag => {
      // 如果数组元素是字符串
      if (typeof tag === 'string') {
        // 移除可能存在的引号
        tag = tag.replace(/"/g, '')
        // 如果包含逗号，按逗号分隔
        if (tag.includes(',')) {
          return tag.split(',').map(item => item.trim())
        }
        // 否则直接返回
        return tag.trim()
      }
      // 非字符串类型转换为字符串
      return String(tag)
    })
  }

  // 其他情况，转换为字符串处理
  return String(tagsData).split(',').map(item => item.trim().replace(/["\[\]]/g, ''))
})

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN')
}

// 获取用户信息
const getUserInfo = async () => {
  try {
    // 确保userId是有效的数字
    const validUserId = parseInt(userId.value, 10)
    if (isNaN(validUserId)) {
      console.error('无效的用户ID:', userId.value)
      ElMessage.error('无效的用户ID')
      return
    }

    loading.value = true

    // 显式调用后端接口
    const res = await getUserInfoService(validUserId)
    // 尝试不同的数据获取方式，适配后端返回格式
    // 注意：后端返回的成功状态码是0而不是200
    if (res && res.code === 0 && res.data) {
      userInfo.value = res.data || {}
      // 设置好友状态
      if (userInfo.value.hasOwnProperty('isFriend')) {
        userStore.isFriend = userInfo.value.isFriend
      }
    } else if (res && (res.id || res.username)) {
      // 后端可能直接返回用户信息对象
      userInfo.value = res || {}
      // 设置好友状态
      if (userInfo.value.hasOwnProperty('isFriend')) {
        userStore.isFriend = userInfo.value.isFriend
      }
    } else {
      console.error('获取用户信息失败，响应格式不符合预期:', JSON.stringify(res, null, 2))
      ElMessage.error('获取用户信息失败，请重试')
      return
    }

    // 渲染能力图
    renderAbilityChart()
  } catch (error) {
    ElMessage.error('获取用户信息失败，请检查网络连接')
  } finally {
    loading.value = false
  }
}

// 获取用户加入的队伍信息
const getUserTeams = async () => {
  try {
    // 确保userId是有效的数字
    const validUserId = parseInt(userId.value, 10)
    if (isNaN(validUserId)) {
      console.error('无效的用户ID:', userId.value)
      return
    }
    // 调用Pinia store中的方法
    await teamStore.getUserTeams(validUserId)
  } catch (error) {
    console.error('获取用户队伍信息请求异常:', error)
    console.error('错误详情:', error.message)
    console.error('错误堆栈:', error.stack)
  }
}

// 监听路由参数变化，当userId变化时重新获取用户信息、队伍信息
watch(
  () => route.query.userId,
  (newUserId) => {
    if (newUserId) {
      userId.value = newUserId
      getUserInfo()
      getUserTeams()
    }
  }
)

// 组件挂载时获取用户信息、队伍信息
onMounted(() => {
  getUserInfo()
  getUserTeams()
})

// 渲染能力图函数
const renderAbilityChart = () => {
  // 使用用户的能力数据，如果没有则使用默认值
  const abilityData = userInfo.value.abilities || [
    { name: '技能能力', value: 80 },
    { name: '团队协调', value: 75 },
    { name: '沟通能力', value: 85 },
    { name: '学习能力', value: 90 },
    { name: '创新思维', value: 70 }
  ]

  const chartDom = document.getElementById('abilityChart')
  if (!chartDom) return

  const myChart = echarts.init(chartDom)
  const option = {
    radar: {
      indicator: abilityData.map(item => ({
        name: item.name,
        max: 100
      }))
    },
    series: [
      {
        name: '用户能力',
        type: 'radar',
        data: [
          {
            value: abilityData.map(item => item.value),
            name: '能力值',
            areaStyle: {
              color: 'rgba(103, 194, 58, 0.3)'
            },
            lineStyle: {
              color: 'rgba(103, 194, 58, 1)'
            },
            itemStyle: {
              color: 'rgba(103, 194, 58, 1)'
            }
          }
        ]
      }
    ]
  }

  option && myChart.setOption(option)

  // 响应窗口大小变化
  window.addEventListener('resize', () => {
    myChart.resize()
  })
}

// 增加留言按钮点击事件
const handleAddMessage = () => {
  ElMessage.info('增加留言功能开发中')
}

// 删除好友按钮点击事件
const handleDeleteFriend = async () => {
  try {
    // 确保userId是有效的数字
    const validUserId = parseInt(userId.value, 10)
    if (isNaN(validUserId)) {
      console.error('无效的用户ID:', userId.value)
      ElMessage.error('无效的用户ID')
      return
    }

    // 调用用户store中的deleteFriend方法
    const response = await userStore.deleteFriend(validUserId)

    // 处理响应结果
    if (response && response.code === 0) {
      ElMessage.success('删除好友成功')
    } else {
      ElMessage.error('删除好友失败: ' + (response.message || '未知错误'))
    }
  } catch (error) {
    console.error('删除好友请求异常:', error)
    ElMessage.error('删除好友失败，请稍后重试')
  }
}

// 添加好友按钮点击事件
const handleAddFriend = async () => {
  try {
    // 确保userId是有效的数字
    const validUserId = parseInt(userId.value, 10)
    if (isNaN(validUserId)) {
      console.error('无效的用户ID:', userId.value)
      ElMessage.error('无效的用户ID')
      return
    }

    // 调用用户store中的addFriend方法
    const response = await userStore.addFriend(validUserId)

    // 处理响应结果
    if (response && response.code === 0) {
      ElMessage.success('添加好友成功')
    } else {
      ElMessage.error('添加好友失败: ' + (response.message || '未知错误'))
    }
  } catch (error) {
    console.error('添加好友请求异常:', error)
    ElMessage.error('添加好友失败，请稍后重试')
  }
}


</script>

<style scoped>
.user-center {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.back-button-container {
  margin-bottom: 20px;
  text-align: left;
}

/* 用户头部信息卡片 */
.user-header-card {
  margin-bottom: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.user-header {
  display: flex;
  align-items: center;
  padding: 20px;
}

.user-avatar {
  margin-right: 20px;
}

.user-basic-info {
  flex: 1;
}

.user-name {
  margin: 0 0 10px 0;
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.user-tags {
  margin-bottom: 10px;
}

.user-tags .el-tag {
  background-color: #52c41a;
  color: white;
  border-color: #52c41a;
  border-radius: 12px;
  font-size: 14px;
  padding: 4px 12px;
  margin-right: 8px;
  margin-bottom: 8px;
}

.user-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 14px;
  color: #606266;
}

.meta-item {
  display: flex;
  align-items: center;
}

/* 主要内容区域 */
.main-content {
  display: flex;
  gap: 20px;
}

.left-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.right-section {
  width: 350px;
  flex-shrink: 0;
}

/* 卡片通用样式 */
.el-card {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
}

.software-tag {
  font-size: 12px;
  color: #909399;
  font-weight: normal;
}

/* 个人信息卡片 */
.info-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.info-item {
  display: flex;
  align-items: flex-start;
}

.info-label {
  width: 80px;
  font-weight: 500;
  color: #303133;
  flex-shrink: 0;
}

.info-value {
  flex: 1;
  color: #606266;
  word-break: break-word;
}

.info-tags {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.info-tags .el-tag {
  background-color: #52c41a;
  color: white;
  border-color: #52c41a;
  border-radius: 12px;
  font-size: 14px;
  padding: 4px 12px;
  margin-right: 8px;
  margin-bottom: 8px;
}

/* 能力图样式 */
.ability-card {
  height: 350px;
}

.ability-chart {
  width: 100%;
  height: 280px;
}

/* 功能按钮 */
.action-buttons {
  display: flex;
  gap: 10px;
}

.action-btn {
  flex: 1;
  height: 40px;
  font-size: 14px;
}

/* 队伍列表卡片 */
.teams-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.team-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 4px;
  background-color: #f5f7fa;
  transition: all 0.3s ease;
}

.team-item:hover {
  background-color: #ecf5ff;
}

.team-avatar {
  width: 40px;
  height: 40px;
  background-color: #409eff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.team-name {
  font-weight: 500;
  color: #303133;
  margin-bottom: 4px;
}

.team-description {
  font-size: 12px;
  color: #909399;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.no-teams {
  text-align: center;
  padding: 20px;
  color: #909399;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }

  .right-section {
    width: 100%;
  }

  .user-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .user-avatar {
    margin-bottom: 15px;
  }
}
</style>