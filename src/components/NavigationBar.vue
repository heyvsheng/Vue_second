<template>
  <!-- 全局导航栏 -->
  <header class="global-nav">
    <div class="nav-container">
      <div class="nav-logo">
        <router-link to="/">青年志愿服务平台</router-link>
      </div>
      <nav class="nav-menu">
        <router-link to="forum" class="nav-item" active-class="active">论坛</router-link>
        <router-link to="match" class="nav-item" active-class="active">志愿服务匹配</router-link>
        <router-link to="ai" class="nav-item" active-class="active">智能指导</router-link>
        <router-link to="chatLayout" class="nav-item" active-class="active">好友列表</router-link>
      </nav>
      <div class="nav-user">
        <div class="user-menu">

          <el-dropdown @command="handleCommand">
            <!-- 使用计算属性动态绑定头像 -->
            <img :src="userAvatar" alt="用户头像" class="user-avatar"></img>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">
                  <el-icon>
                    <User />
                  </el-icon>个人中心
                </el-dropdown-item>
                <el-dropdown-item command="logout" divided>
                  <el-icon>
                    <SwitchButton />
                  </el-icon>退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>

        <span class="user-welcome">欢迎，志愿者{{ username }}</span>
      </div>
    </div>

    <router-view></router-view>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';
import { computed } from 'vue';
import { ElMessage } from 'element-plus';
import { useUserStore } from '@/stores/modules/user.js';

const router = useRouter(); // 获取router实例
const userStore = useUserStore(); // 获取用户store实例


// console.log(userStore.getToken().username);
console.log(userStore.getUserInfo());

// 使用Pinia store获取用户名
const username = computed(() => userStore.getToken().username || '');

// 使用Pinia store获取用户头像
const userAvatar = computed(() => {
  return userStore.getToken().avatarUrl || '/assets/img/ava/ava1.jpg';
});


const handleCommand = (command) => {
  if (command === 'logout') {
    handleLogout();
  } else if (command === 'profile') {
    // 处理个人中心逻辑
    router.push('/user-center');
  }
}

// 退出登录逻辑
const handleLogout = async () => {
  try {
    // 使用store的logout方法
    await userStore.logout();

    // 显示成功消息
    ElMessage.success('退出登录成功');

    // 跳转到登录页面或首页
    router.replace({ path: '/' });
  } catch (error) {
    console.error('退出登录失败:', error);
    ElMessage.warning('退出登录失败');
    router.replace({ path: '/' });
  }
}
</script>

<style scoped>
/* 全局导航栏样式 */
.global-nav {
  background-color: #28a745;
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.nav-logo {
  font-size: 24px;
  font-weight: bold;
}

.nav-logo a {
  color: white;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  gap: 30px;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-size: 16px;
  padding: 10px 15px;
  border-radius: 5px;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-item.active {
  background-color: white;
  color: #28a745;
  font-weight: 500;
}

.nav-user {
  display: flex;
  align-items: center;
  gap: 20px;


  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }
}

.user-welcome {
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    height: auto;
    padding: 15px 0;
  }

  .nav-menu {
    margin: 15px 0;
    gap: 15px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .nav-item {
    font-size: 14px;
    padding: 8px 12px;
  }
}
</style>