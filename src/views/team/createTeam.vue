<template>
    <div class="create-team">
        <div class="form-container">
            <h2 class="form-title">创建新队伍</h2>
            <p class="form-subtitle">开启您的团队协作之旅</p>

            <el-form :model="teamForm" :rules="rules" ref="teamFormRef" class="team-form">
                <!-- 队伍头像 -->
                <el-form-item label="队伍头像" prop="avatar">
                    <div class="avatar-uploader">
                        <div class="avatar-placeholder" @click="triggerAvatarUpload">
                            <el-icon>
                                <Plus />
                            </el-icon>
                            <span>点击上传</span>
                        </div>
                        <input type="file" ref="avatarInput" class="avatar-input" @change="handleAvatarUpload"
                            accept="image/*">
                    </div>
                </el-form-item>

                <!-- 队伍名称 -->
                <el-form-item label="队伍名称" prop="name">
                    <el-input v-model="teamForm.name" placeholder="输入2-20个字符" />
                </el-form-item>

                <!-- 队伍描述 -->
                <el-form-item label="队伍描述" prop="description">
                    <el-input v-model="teamForm.description" type="textarea" placeholder="请输入队伍描述" rows="4" />
                </el-form-item>

                <!-- 最大人数和过期时间 -->
                <div class="form-row">
                    <el-form-item label="最大人数" prop="maxNum" style="margin-right: 20px;">
                        <el-input-number v-model="teamForm.maxNum" :min="1" :max="50" />
                    </el-form-item>
                    <el-form-item label="过期时间" prop="expireTime">
                        <el-date-picker v-model="teamForm.expireTime" type="datetime" placeholder="选择过期时间"
                            style="width: 200px;" />
                    </el-form-item>
                </div>



                <!-- 表单按钮 -->
                <el-form-item>
                    <el-button type="primary" @click="submitForm" class="create-btn">立即创建</el-button>
                    <el-button @click="resetForm">重置表单</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script setup name="CreateTeam">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useTeamStore } from '@/stores/modules/team.js'

// 初始化路由实例
const router = useRouter()

// 表单数据
const teamForm = reactive({
    name: '',
    avatar: '',
    description: '',
    maxNum: 6,
    expireTime: ''
})

// 表单验证规则
const rules = reactive({
    name: [
        { required: true, message: '请输入队伍名称', trigger: 'blur' },
        { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
    ],
    description: [
        { required: true, message: '请输入队伍描述', trigger: 'blur' },
        { min: 10, max: 512, message: '长度在 10 到 512 个字符', trigger: 'blur' }
    ],
    maxNum: [
        { required: true, message: '请输入队伍最大人数', trigger: 'blur' },
        { type: 'number', min: 1, max: 20, message: '人数在 1 到 20 之间', trigger: 'blur' }
    ],
    expireTime: [
        { required: true, message: '请选择过期时间', trigger: 'change' },
        {
            validator: (rule, value, callback) => {
                if (value && new Date(value) <= new Date()) {
                    callback(new Error('过期时间必须大于当前时间'))
                } else {
                    callback()
                }
            },
            trigger: 'change'
        }
    ]
})

// 表单引用
const teamFormRef = ref(null)
// 头像上传相关
const avatarInput = ref(null)
// 初始化team store
const teamStore = useTeamStore()

// 触发头像上传
const triggerAvatarUpload = () => {
    avatarInput.value?.click()
}

// 处理头像上传
const handleAvatarUpload = (event) => {
    const file = event.target.files?.[0]
    if (file) {
        // 这里可以添加图片上传逻辑，目前只是模拟
        const reader = new FileReader()
        reader.onload = (e) => {
            teamForm.avatar = e.target.result
        }
        reader.readAsDataURL(file)
        ElMessage.success('头像上传成功')
    }
}

// 提交表单
const submitForm = async () => {
    if (!teamFormRef.value) return
    try {
        await teamFormRef.value.validate()

        // 准备提交的数据
        const submitData = {
            ...teamForm,
            // 固定为公开队伍（status: 0）
            status: 0,
            // 如果expireTime是Date对象，转换为ISO字符串
            expireTime: teamForm.expireTime ? new Date(teamForm.expireTime).toISOString() : null
        }

        // 调用创建队伍的API
        const response = await teamStore.createTeam(submitData)

        // 处理成功响应
        if (response.code === 0 || response.success) {
            ElMessage.success('队伍创建成功')
            // 重置表单
            resetForm()
            // 跳转到match队伍列表页面
            router.push('/match')
        } else {
            // 处理错误响应
            ElMessage.error(`创建失败: ${response.message || '服务器错误'}`)
        }
    } catch (error) {
        // 处理异常情况
        console.error('创建队伍失败:', error)
        ElMessage.error(`创建失败: ${error.message || '网络错误'}`)
    }
}

// 重置表单
const resetForm = () => {
    if (!teamFormRef.value) return
    teamFormRef.value.resetFields()
    // 重置头像
    teamForm.avatar = ''
    if (avatarInput.value) {
        avatarInput.value.value = ''
    }
}
</script>

<style scoped>
.create-team {
    background-color: #f5f7fa;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.form-container {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.08);
    padding: 30px;
    width: 100%;
    max-width: 500px;
}

.form-title {
    margin: 0 0 5px 0;
    font-size: 20px;
    color: #333;
    text-align: center;
}

.form-subtitle {
    margin: 0 0 25px 0;
    font-size: 14px;
    color: #909399;
    text-align: center;
}

.team-form {
    width: 100%;
}

.team-form .el-form-item__label {
    font-weight: 500;
    color: #606266;
}

/* 头像上传样式 */
.avatar-uploader {
    position: relative;
    display: inline-block;
}

.avatar-placeholder {
    width: 100px;
    height: 100px;
    border: 2px dashed #dcdfe6;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;
    background-color: #f5f7fa;
}

.avatar-placeholder:hover {
    border-color: #409eff;
}

.avatar-placeholder .el-icon {
    font-size: 24px;
    color: #c0c4cc;
    margin-bottom: 5px;
}

.avatar-placeholder span {
    font-size: 12px;
    color: #c0c4cc;
}

.avatar-input {
    display: none;
}

/* 表单行样式 */
.form-row {
    display: flex;
    align-items: flex-start;
    margin-bottom: 20px;
}

.form-row>.el-form-item {
    flex: 1;
    margin-bottom: 0;
}

/* 按钮样式 */
.create-btn {
    background-color: #409eff;
    border-color: #409eff;
    width: 120px;
}

.create-btn:hover {
    background-color: #66b1ff;
    border-color: #66b1ff;
}

/* 响应式设计 */
@media (max-width: 576px) {
    .form-container {
        padding: 20px;
    }

    .form-row {
        flex-direction: column;
    }

    .form-row>.el-form-item {
        margin-bottom: 20px;
    }
}
</style>