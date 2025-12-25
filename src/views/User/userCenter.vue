<template>
  <div class="user-center">
    <!-- 返回按钮 -->
    <div class="back-button-container">
      <el-button type="primary" plain @click="goBack" :icon="Back">返回</el-button>
    </div>
    <!-- 用户基本信息区域 -->
    <el-card class="user-header-card">
      <div class="user-header">
        <div class="user-avatar">
          <el-image :src="userInfo.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
            fit="cover" style="width: 100px; height: 100px; border-radius: 50%" />
        </div>
        <div class="user-basic-info">
          <div class="user-name-row">
            <h2 class="user-name">{{ userInfo.username || '未知用户' }}</h2>
            <el-button type="primary" size="small" @click="editProfile">
              <el-icon>
                <Edit />
              </el-icon> 编辑资料
            </el-button>
          </div>
          <div class="user-meta">
            <span class="meta-item">账号: {{ userInfo.userAccount || '未知' }}</span>
            <span class="meta-item">角色: {{ userInfo.userRole || '伙伴' }}</span>
            <span class="meta-item">加入时间: {{ formatDate(userInfo.createTime) || '未知' }}</span>
          </div>
          <div class="user-introduction">
            {{ userInfo.introduction || '暂无个人简介' }}
          </div>
        </div>
      </div>
    </el-card>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 个人信息与设置区域 -->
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
              <span class="info-label">电话号码:</span>
              <span class="info-value">{{ userInfo.phone || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">政治面貌:</span>
              <span class="info-value">{{ userInfo.politicalStatus || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">专业:</span>
              <span class="info-value">{{ userInfo.major || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">学校:</span>
              <span class="info-value">{{ userInfo.school || '未知' }}</span>
            </div>
          </div>
        </el-card>

        <!-- 账号设置卡片 -->
        <el-card class="settings-card">
          <template #header>
            <div class="card-header">
              <span>账号设置</span>
            </div>
          </template>
          <div class="settings-list">
            <div class="setting-item" @click="showChangePassword">
              <span class="setting-label">修改密码</span>
              <el-icon class="setting-icon">
                <ArrowRight />
              </el-icon>
            </div>
            <div class="setting-item" @click="showPrivacySettings">
              <span class="setting-label">隐私设置</span>
              <el-icon class="setting-icon">
                <ArrowRight />
              </el-icon>
            </div>
            <div class="setting-item" @click="showNotificationSettings">
              <span class="setting-label">通知设置</span>
              <el-icon class="setting-icon">
                <ArrowRight />
              </el-icon>
            </div>
          </div>
        </el-card>
      </div>

      <!-- 活动记录区域 -->
      <div class="right-section">
        <!-- 我的活动卡片 -->
        <el-card class="activities-card">
          <template #header>
            <div class="card-header">
              <span>我的活动</span>
              <el-button type="primary" size="small" @click="createActivity">
                <el-icon>
                  <Plus />
                </el-icon> 创建活动
              </el-button>
            </div>
          </template>
          <div class="activities-list">
            <div v-for="(activity, index) in userInfo.activities || []" :key="index" class="activity-item">
              <div class="activity-time">{{ formatDate(activity.createTime) || '未知时间' }}</div>
              <div class="activity-content">{{ activity.content || '无内容' }}</div>
            </div>
            <div v-if="!(userInfo.activities && userInfo.activities.length)" class="no-activities">
              暂无活动记录
            </div>
          </div>
        </el-card>

        <!-- 我的贡献卡片 -->
        <el-card class="contributions-card">
          <template #header>
            <div class="card-header">
              <span>我的贡献</span>
            </div>
          </template>
          <div class="contributions-content">
            <div class="contribution-item">
              <span class="contribution-label">参与志愿服务次数:</span>
              <span class="contribution-value">{{ userInfo.serviceCount || 0 }}</span>
            </div>
            <div class="contribution-item">
              <span class="contribution-label">累计服务时长:</span>
              <span class="contribution-value">{{ userInfo.serviceHours || 0 }} 小时</span>
            </div>
            <div class="contribution-item">
              <span class="contribution-label">获得积分:</span>
              <span class="contribution-value">{{ userInfo.points || 0 }} 积分</span>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup name="UserCenter">
import { ref, onMounted } from 'vue'
import { Edit, ArrowRight, Plus, Back } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/modules/user.js'
import { userRegisterService } from '@/api/user/user'

// 路由实例
const router = useRouter()

// 返回上一页
const goBack = () => {
  router.back()
}

// 响应式数据
const userInfo = ref({})
const loading = ref(false)

// 初始化用户store
const userStore = useUserStore()

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN')
}

// 解析JWT token中的payload信息
const parseToken = (token) => {
  console.log('进入parseToken函数，token值:', token, '类型:', typeof token)

  // 如果token是对象且包含用户信息直接返回
  if (token && typeof token === 'object' && token.username) {
    console.log('token是用户信息对象，直接返回:', token)
    return token
  }

  // 确保token是字符串类型
  if (!token || typeof token !== 'string') {
    console.error('token不是字符串类型:', token)
    return null
  }

  try {
    // JWT格式：header.payload.signature
    const parts = token.split('.')
    if (parts.length !== 3) {
      console.error('token格式不正确，缺少部分:', parts)
      return null
    }

    // 解码payload部分（Base64URL）
    const payload = parts[1]
    // 将Base64URL转换为Base64
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    // 解码Base64
    const decoded = decodeURIComponent(atob(base64).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    }).join(''))

    return JSON.parse(decoded)
  } catch (error) {
    console.error('解析token失败:', error)
    return null
  }
}

// 获取用户信息（当前登录用户）- 从Pinia store获取，若失败则尝试从token解析
const getUserInfo = async () => {
  loading.value = true
  const token = userStore.getToken()
  console.log('从store获取的token:', token, '类型:', typeof token)
  if (token) {
    const parsedToken = parseToken(token)
    if (parsedToken) {
      // 从token中提取用户信息（具体字段根据实际token结构调整）
      userInfo.value = {
        username: parsedToken.username || parsedToken.sub || '未知用户',
        userId: parsedToken.userId || parsedToken.sub || '',
        userRole: parsedToken.userRole || '伙伴'
        // 可以根据token中实际包含的字段添加更多信息
      }
      console.log('从token解析用户信息成功:', userInfo.value)
      ElMessage.info('已从token获取基本用户信息')
    } else {
      console.error('解析token失败')
      userInfo.value = {}
      ElMessage.warning('未找到用户信息，请重新登录')
    }
  } else {
    console.error('未找到token')
    userInfo.value = {}
    ElMessage.warning('未找到用户信息，请重新登录')
  }
}

console.log(userStore.getToken())

// 编辑资料
const editProfile = () => {
  ElMessage.info('编辑资料功能开发中')
}

// 修改密码
const showChangePassword = () => {
  ElMessage.info('修改密码功能开发中')
}

// 隐私设置
const showPrivacySettings = () => {
  ElMessage.info('隐私设置功能开发中')
}

// 通知设置
const showNotificationSettings = () => {
  ElMessage.info('通知设置功能开发中')
}

// 创建活动
const createActivity = () => {
  ElMessage.info('创建活动功能开发中')
}

// 组件挂载时获取用户信息
onMounted(() => {
  getUserInfo()
})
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
  align-items: flex-start;
  padding: 20px;
}

.user-avatar {
  margin-right: 20px;
}

.user-basic-info {
  flex: 1;
}

.user-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.user-name {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.user-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 14px;
  color: #606266;
  margin-bottom: 10px;
}

.meta-item {
  display: flex;
  align-items: center;
}

.user-introduction {
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
  margin-top: 10px;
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
  display: flex;
  flex-direction: column;
  gap: 20px;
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

/* 设置卡片 */
.settings-list {
  display: flex;
  flex-direction: column;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #ebeef5;
  cursor: pointer;
  transition: all 0.3s ease;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  background-color: #f5f7fa;
  padding-left: 10px;
}

.setting-label {
  color: #303133;
  font-size: 14px;
}

.setting-icon {
  color: #c0c4cc;
  font-size: 14px;
}

/* 活动记录卡片 */
.activities-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.activity-item {
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.activity-time {
  font-size: 12px;
  color: #909399;
  margin-bottom: 5px;
}

.activity-content {
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
}

.no-activities {
  text-align: center;
  padding: 20px;
  color: #909399;
}

/* 贡献卡片 */
.contributions-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 10px 0;
}

.contribution-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
}

.contribution-label {
  color: #303133;
  font-size: 14px;
}

.contribution-value {
  color: #409eff;
  font-size: 16px;
  font-weight: 600;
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

  .user-name-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>