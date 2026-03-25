<template>
    <div class="friend-list-container">
        <!-- 顶部导航栏  好友组件-->
        <el-header class="friend-list-header">
            <div class="header-title">好友</div>
            <div class="header-actions">
                <el-button type="text" :icon="Plus">添加</el-button>
                <el-button type="text" :icon="Setting">设置</el-button>
            </div>
        </el-header>

        <!-- 搜索栏 -->
        <div class="search-container">
            <el-input v-model="searchText" placeholder="搜索" prefix-icon="Search" clearable @change="handleSearch" />
        </div>

        <!-- 好友列表 -->
        <el-main class="friend-list-main">
            <!-- 分组标题 -->
            <div class="group-title">星标朋友</div>
            <!-- 好友列表项 -->
            <div class="friend-item" v-for="friend in starredFriends" :key="friend.id" @click="selectFriend(friend.id)">
                <div class="friend-avatar">
                    <el-image
                        :src="friend.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
                        fit="cover" />
                </div>
                <div class="friend-info">
                    <div class="friend-name">{{ friend.username }}</div>
                    <div class="friend-last-message">{{ friend.lastMessage || '暂无消息' }}</div>
                </div>
                <div class="friend-meta">
                    <div class="message-time">{{ friend.lastMessageTime || '' }}</div>
                    <div v-if="friend.unreadCount > 0" class="unread-count">{{ friend.unreadCount }}</div>
                </div>
            </div>

            <!-- 分组标题 -->
            <div class="group-title">朋友</div>
            <!-- 好友列表项 -->
            <div class="friend-item" v-for="friend in friends" :key="friend.id" @click="selectFriend(friend.id)">
                <div class="friend-avatar">
                    <el-image
                        :src="friend.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
                        fit="cover" />
                </div>
                <div class="friend-info">
                    <div class="friend-name">{{ friend.username }}</div>
                    <div class="friend-last-message">{{ friend.lastMessage || '暂无消息' }}</div>
                </div>
                <div class="friend-meta">
                    <div class="message-time">{{ friend.lastMessageTime || '' }}</div>
                    <div v-if="friend.unreadCount > 0" class="unread-count">{{ friend.unreadCount }}</div>
                </div>
            </div>

            <!-- 空状态处理 -->
            <div v-if="friends.length === 0 && starredFriends.length === 0" class="empty-state">
                <el-empty description="暂无好友" />
            </div>
        </el-main>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Setting, Search } from '@element-plus/icons-vue'

// 定义事件
const emit = defineEmits(['friend-select'])

// 搜索功能
const searchText = ref('')
const handleSearch = () => {
    console.log('搜索好友:', searchText.value)
    // 实现搜索逻辑
}

// 选择好友事件
const selectFriend = (friendId) => {
    emit('friend-select', friendId)
}

// 模拟好友数据
const starredFriends = ref([
    {
        id: 1,
        username: '张三',
        avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        lastMessage: '你好，最近在忙什么？',
        lastMessageTime: '10:30',
        unreadCount: 2
    },
    {
        id: 2,
        username: '李四',
        avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        lastMessage: '明天的会议准备得怎么样了？',
        lastMessageTime: '昨天',
        unreadCount: 0
    }
])

const friends = ref([
    {
        id: 3,
        username: '王五',
        avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        lastMessage: '一起吃饭吗？',
        lastMessageTime: '昨天',
        unreadCount: 1
    },
    {
        id: 4,
        username: '赵六',
        avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        lastMessage: '项目进度如何？',
        lastMessageTime: '周三',
        unreadCount: 0
    },
    {
        id: 5,
        username: '孙七',
        avatarUrl: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        lastMessage: '周末有空吗？',
        lastMessageTime: '上周',
        unreadCount: 0
    }
])

onMounted(() => {
    // 页面加载时的初始化逻辑
    console.log('好友列表组件加载完成')
})
</script>

<style scoped>
.friend-list-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background-color: #f5f5f5;
}

.friend-list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #ffffff;
    border-bottom: 1px solid #e8e8e8;
    padding: 0 20px;
    height: 60px;
}

.header-title {
    font-size: 18px;
    font-weight: bold;
}

.header-actions {
    display: flex;
    gap: 10px;
}

.header-actions .el-button {
    color: #52c41a;
}

.search-container {
    padding: 10px 20px;
    background-color: #f5f5f5;
}

.friend-list-main {
    flex: 1;
    overflow-y: auto;
    padding: 0;
    background-color: #ffffff;
}

.group-title {
    padding: 10px 20px;
    background-color: #f5f5f5;
    font-size: 14px;
    color: #666;
    font-weight: bold;
}

.friend-item {
    display: flex;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
    transition: background-color 0.2s;
}

.friend-item:hover {
    background-color: #f5f5f5;
}

.friend-avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    overflow: hidden;
    margin-right: 15px;
}

.friend-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.friend-info {
    flex: 1;
    min-width: 0;
}

.friend-name {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 5px;
}

.friend-last-message {
    font-size: 14px;
    color: #999;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.friend-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
}

.message-time {
    font-size: 12px;
    color: #999;
}

.unread-count {
    background-color: #52c41a;
    color: white;
    border-radius: 10px;
    min-width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    padding: 0 6px;
}

.header-title {
    font-size: 18px;
    font-weight: bold;
    color: #52c41a;
}

.group-title {
    padding: 10px 20px;
    background-color: #f6ffed;
    font-size: 14px;
    color: #52c41a;
    font-weight: bold;
    border-left: 3px solid #52c41a;
}

.friend-item:hover {
    background-color: #f6ffed;
}

.empty-state {
    padding: 40px 0;
    text-align: center;
}
</style>