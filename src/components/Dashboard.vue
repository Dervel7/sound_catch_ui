<template>
  <div class="dashboard-container">
    <el-container>
      <el-header>
        <div class="header-content">
          <h1>Dashboard</h1>
          <div class="user-info">
            <el-avatar :size="40" style="margin-right: 10px">
              {{ currentUser.name.charAt(0) }}
            </el-avatar>
            <span>{{ currentUser.name }} ({{ currentUser.role }})</span>
            <el-button type="danger" @click="handleLogout" style="margin-left: 15px">
              Logout
            </el-button>
          </div>
        </div>
      </el-header>
      
      <el-main>
        <div class="dashboard-grid">
          <!-- Download Videos Card -->
          <el-card class="dashboard-card" shadow="hover">
            <template #header>
              <div class="card-header">
                <el-icon :size="40" color="#409eff"><VideoCamera /></el-icon>
                <h3>Download Videos</h3>
              </div>
            </template>
            <p>Enter video URLs to download your favorite content</p>
            <el-button type="primary" @click="navigateTo('/downloader')" style="width: 100%">
              Start Downloading
            </el-button>
          </el-card>

          <!-- My Downloads Card -->
          <el-card class="dashboard-card" shadow="hover">
            <template #header>
              <div class="card-header">
                <el-icon :size="40" color="#67c23a"><Download /></el-icon>
                <h3>My Downloads</h3>
              </div>
            </template>
            <p>View and manage your download history</p>
            <el-button type="success" @click="navigateTo('/downloads')" style="width: 100%">
              View Downloads
            </el-button>
          </el-card>

          <!-- Music Player Card -->
          <el-card class="dashboard-card" shadow="hover">
            <template #header>
              <div class="card-header">
                <el-icon :size="40" color="#9c27b0"><Headset /></el-icon>
                <h3>Music Player</h3>
              </div>
            </template>
            <p>Play and enjoy your downloaded music</p>
            <el-button type="info" @click="navigateTo('/music')" style="width: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border: none;">
              Open Player
            </el-button>
          </el-card>

          <!-- User Management Card (Admin/SuperAdmin only) -->
          <el-card 
            v-if="isAdmin" 
            class="dashboard-card" 
            shadow="hover"
          >
            <template #header>
              <div class="card-header">
                <el-icon :size="40" color="#e6a23c"><User /></el-icon>
                <h3>User Management</h3>
              </div>
            </template>
            <p>Manage users and their permissions</p>
            <el-button type="warning" @click="navigateTo('/users')" style="width: 100%">
              Manage Users
            </el-button>
          </el-card>

          <!-- Statistics Card -->
          <el-card class="dashboard-card dashboard-stats" shadow="hover">
            <template #header>
              <div class="card-header">
                <el-icon :size="40" color="#909399"><DataAnalysis /></el-icon>
                <h3>Statistics</h3>
              </div>
            </template>
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-value">{{ stats.totalDownloads }}</div>
                <div class="stat-label">Total Downloads</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ stats.pendingDownloads }}</div>
                <div class="stat-label">Pending Downloads</div>
              </div>
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { VideoCamera, Download, User, DataAnalysis, Headset } from '@element-plus/icons-vue'

const router = useRouter()

interface User {
  name: string
  role: 'SuperAdmin' | 'Admin' | 'User' | 'Guest'
}

// In a real app, this would come from authentication store/service
const currentUser = ref<User>({
  name: 'User',
  role: 'User'
})

const stats = ref({
  totalDownloads: 0,
  pendingDownloads: 0
})

const isAdmin = computed(() => {
  return currentUser.value.role === 'Admin' || currentUser.value.role === 'SuperAdmin'
})

const navigateTo = (path: string) => {
  router.push(path)
}

const handleLogout = () => {
  ElMessageBox.confirm(
    'Are you sure you want to logout?',
    'Confirm Logout',
    {
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel',
      type: 'warning',
      customClass: 'custom-message-box',
      confirmButtonClass: 'custom-confirm-button',
      cancelButtonClass: 'custom-cancel-button',
      center: true,
      draggable: true,
      dangerouslyUseHTMLString: false
    }
  ).then(() => {
    ElMessage({
      message: 'Logged out successfully',
      type: 'success',
      duration: 2000,
      customClass: 'custom-message'
    })
    router.push('/login')
  }).catch(() => {
    // User cancelled
  })
}

// Load user data from localStorage or session
onMounted(() => {
  const savedUser = localStorage.getItem('currentUser')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
  }
  
  // Load stats from localStorage
  const savedStats = localStorage.getItem('downloadStats')
  if (savedStats) {
    stats.value = JSON.parse(savedStats)
  }
})
</script>

<style scoped>
@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
}

.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.el-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.header-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-content h1 {
  margin: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 28px;
  font-weight: bold;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #606266;
  font-size: 14px;
  font-weight: 500;
}

.el-main {
  padding: 40px 20px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-card {
  transition: all 0.3s ease;
  border-radius: 20px;
  border: none;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  animation: float 3s ease-in-out infinite;
}

.dashboard-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

.dashboard-card:nth-child(1) {
  animation-delay: 0s;
}

.dashboard-card:nth-child(2) {
  animation-delay: 0.5s;
}

.dashboard-card:nth-child(3) {
  animation-delay: 1s;
}

.dashboard-card:nth-child(4) {
  animation-delay: 1.5s;
}

.card-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 10px 0;
}

.card-header h3 {
  margin: 0;
  color: #303133;
  text-align: center;
  font-size: 22px;
  font-weight: bold;
}

.dashboard-card p {
  text-align: center;
  color: #606266;
  margin: 20px 0;
  min-height: 40px;
  font-size: 15px;
}

:deep(.el-button) {
  border-radius: 25px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
}

:deep(.el-button:hover) {
  transform: scale(1.05);
}

.dashboard-stats {
  grid-column: span 1;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 20px;
}

.stat-item {
  text-align: center;
  padding: 15px;
  background: #f5f7fa;
  border-radius: 8px;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}
</style>
