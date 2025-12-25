<template>
  <div class="chat-container">
    <!-- 顶部导航栏 -->
    <el-header class="chat-header">
      <div class="chat-user-info">
        <div class="user-avatar">
          <el-image :src="friendInfo.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
            fit="cover" />
        </div>
        <div class="user-name">{{ friendInfo.username || '好友' }}</div>
      </div>
      <div class="header-actions">
        <el-button type="text" :icon="Phone">语音</el-button>
        <el-button type="text" :icon="VideoCamera">视频</el-button>
        <el-button type="text" :icon="More">更多</el-button>
      </div>
    </el-header>

    <!-- 消息列表 -->
    <el-main class="chat-messages">
      <!-- 未选择好友时的提示 -->
      <div v-if="!friendId" class="no-selection">
        <el-empty description="请选择一个好友开始聊天" />
      </div>

      <!-- 消息列表 -->
      <template v-else>
        <!-- 消息项 - 对方 -->
        <div class="message-item other" v-for="(msg, index) in messages" :key="index">
          <div class="message-avatar">
            <el-image
              :src="friendInfo.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
              fit="cover" />
          </div>
          <div class="message-content">
            <div class="message-text">{{ msg.content }}</div>
            <div class="message-time">{{ msg.time }}</div>
          </div>
        </div>
      </template>
    </el-main>

    <!-- 消息输入框 -->
    <el-footer class="chat-input" v-if="friendId">
      <div class="input-container">
        <el-button type="text" :icon="Message">表情</el-button>
        <el-button type="text" :icon="Upload">文件</el-button>
        <el-input v-model="messageText" placeholder="输入消息..." clearable @keyup.enter="sendMessage" />
        <el-button type="primary" @click="sendMessage">发送</el-button>
      </div>
    </el-footer>

    <!-- 未选择好友时的底部 -->
    <el-footer class="chat-input" v-else>
      <div class="no-selection-footer">
        <el-input v-model="messageText" placeholder="请选择一个好友开始聊天..." disabled />
      </div>
    </el-footer>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { Phone, VideoCamera, More, Message, Upload } from '@element-plus/icons-vue'

// 定义props
const props = defineProps({
  friendId: {
    type: [Number, String],
    default: null
  }
})

// 发送消息
const messageText = ref('')
const sendMessage = () => {
  if (messageText.value.trim()) {
    console.log('发送消息:', messageText.value)
    messageText.value = ''
  }
}

// 聊天用户信息
const friendInfo = ref({
  username: '',
  avatarUrl: ''
})

// 消息列表
const messages = ref([
  {
    content: '你好，这是一条测试消息！',
    time: '10:30',
    type: 'received'
  },
  {
    content: '你好，我收到了你的消息！',
    time: '10:31',
    type: 'sent'
  },
  {
    content: '最近在忙什么呢？',
    time: '10:32',
    type: 'received'
  }
])

// 监听好友ID变化
watch(() => props.friendId, (newFriendId) => {
  if (newFriendId) {
    // 模拟获取好友信息
    friendInfo.value = {
      username: '好友' + newFriendId,
      avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
    }
  } else {
    // 清空好友信息
    friendInfo.value = {
      username: '',
      avatarUrl: ''
    }
  }
}, { immediate: true })

onMounted(() => {
  console.log('聊天框组件加载完成')
})
</script>

<style scoped>
.chat-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ffffff;
  border-bottom: 1px solid #e8e8e8;
  padding: 0 20px;
  height: 60px;
}

.chat-user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-name {
  font-size: 16px;
  font-weight: bold;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.header-actions .el-button {
  color: #52c41a;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f5f5f5;
}

.no-selection {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-item {
  display: flex;
  margin-bottom: 20px;
  align-items: flex-end;
}

.message-item.other {
  justify-content: flex-start;
}

.message-item.self {
  justify-content: flex-end;
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 10px;
}

.message-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.message-content {
  max-width: 70%;
}

.message-text {
  padding: 10px 15px;
  border-radius: 18px;
  line-height: 1.4;
  word-wrap: break-word;
}

.message-item.other .message-text {
  background-color: #ffffff;
  border-bottom-left-radius: 4px;
}

.message-item.self .message-text {
  background-color: #91d5ff;
  border-bottom-right-radius: 4px;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
  text-align: center;
}

.chat-input {
  background-color: #ffffff;
  border-top: 1px solid #e8e8e8;
  padding: 10px 20px;
}

.input-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.input-container .el-input {
  flex: 1;
}

.input-container .el-button[type="text"] {
  color: #52c41a;
}

.input-container .el-button[type="primary"] {
  background-color: #52c41a;
  border-color: #52c41a;
}

.no-selection-footer {
  display: flex;
  align-items: center;
}

.no-selection-footer .el-input {
  flex: 1;
}
</style>