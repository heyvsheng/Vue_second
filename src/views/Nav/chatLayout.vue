<template>
  <div class="chat-layout-container">
    <!-- 左侧好友列表 -->
    <div class="friend-list-panel">
      <FriendList @friend-select="handleFriendSelect" />
    </div>

    <!-- 右侧聊天框 -->
    <div class="chat-panel">
      <ChatBox :friend-id="selectedFriendId" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FriendList from '../../components/FriendList.vue'
import ChatBox from '../../components/ChatBox.vue'

// 当前选中的好友ID
const selectedFriendId = ref(null)

// 好友选择事件处理函数
const handleFriendSelect = (friendId) => {
  selectedFriendId.value = friendId
  console.log('选择好友:', friendId)
}
</script>

<style scoped>
.chat-layout-container {
  height: 100vh;
  display: flex;
  background-color: #f5f5f5;
}

.friend-list-panel {
  width: 350px;
  border-right: 1px solid #e8e8e8;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
</style>