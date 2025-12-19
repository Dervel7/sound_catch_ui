<template>
  <div class="downloads-container">
    <el-container>
      <el-header>
        <div class="header-content">
          <h1>My Downloads</h1>
          <div class="header-actions">
            <el-button @click="navigateTo('/dashboard')">
              Back to Dashboard
            </el-button>
            <el-button type="danger" @click="handleLogout">
              Logout
            </el-button>
          </div>
        </div>
      </el-header>
      
      <el-main>
        <el-card class="downloads-card">
          <template #header>
            <div class="card-header">
              <h3>Download History</h3>
              <el-button 
                type="danger" 
                size="small" 
                @click="handleClearAll"
                :disabled="downloads.length === 0"
              >
                Clear All
              </el-button>
            </div>
          </template>

          <el-table 
            v-if="downloads.length > 0"
            :data="downloads" 
            style="width: 100%"
            stripe
            :default-sort="{ prop: 'date', order: 'descending' }"
          >
            <el-table-column prop="id" label="ID" width="80" sortable />
            <el-table-column prop="title" label="Video Title" min-width="300" sortable />
            <el-table-column prop="url" label="URL" min-width="250" sortable>
              <template #default="{ row }">
                <el-link :href="row.url" target="_blank" type="primary">
                  {{ row.url }}
                </el-link>
              </template>
            </el-table-column>
            <el-table-column prop="date" label="Download Date" width="180" sortable>
              <template #default="{ row }">
                {{ formatDate(row.date) }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="Status" width="120" sortable>
              <template #default="{ row }">
                <el-tag 
                  :type="getStatusTagType(row.status)"
                  effect="dark"
                >
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="Actions" width="100" fixed="right">
              <template #default="{ row }">
                <el-button 
                  size="small" 
                  type="danger" 
                  @click="handleDelete(row)"
                  :icon="Delete"
                />
              </template>
            </el-table-column>
          </el-table>

          <el-empty 
            v-else
            description="No downloads yet"
            :image-size="150"
          >
            <el-button type="primary" @click="navigateTo('/downloader')">
              Start Downloading
            </el-button>
          </el-empty>
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Delete } from '@element-plus/icons-vue'

const router = useRouter()

interface Download {
  id: number
  title: string
  url: string
  date: string
  status: 'Completed' | 'Failed' | 'Processing'
}

const downloads = ref<Download[]>([
  {
    id: 1,
    title: 'Sample Video 1',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    date: new Date().toISOString(),
    status: 'Completed'
  },
  {
    id: 2,
    title: 'Sample Video 2',
    url: 'https://www.youtube.com/watch?v=example2',
    date: new Date(Date.now() - 86400000).toISOString(),
    status: 'Completed'
  },
  {
    id: 3,
    title: 'Sample Video 3',
    url: 'https://www.youtube.com/watch?v=example3',
    date: new Date(Date.now() - 172800000).toISOString(),
    status: 'Failed'
  }
])

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStatusTagType = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'success'
    case 'Failed':
      return 'danger'
    case 'Processing':
      return 'warning'
    default:
      return 'info'
  }
}

const handleDelete = (download: Download) => {
  ElMessageBox.confirm(
    `Are you sure you want to delete "${download.title}"?`,
    'Delete Download',
    {
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      type: 'warning'
    }
  ).then(() => {
    const index = downloads.value.findIndex(d => d.id === download.id)
    if (index > -1) {
      downloads.value.splice(index, 1)
      ElMessage.success('Download deleted successfully')
      saveDownloads()
    }
  }).catch(() => {
    // User cancelled
  })
}

const handleClearAll = () => {
  ElMessageBox.confirm(
    'Are you sure you want to clear all download history?',
    'Clear All',
    {
      confirmButtonText: 'Clear',
      cancelButtonText: 'Cancel',
      type: 'warning'
    }
  ).then(() => {
    downloads.value = []
    ElMessage.success('All downloads cleared')
    saveDownloads()
  }).catch(() => {
    // User cancelled
  })
}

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
      draggable: true
    }
  ).then(() => {
    ElMessage({
      message: 'Logged out successfully',
      type: 'success',
      duration: 2000
    })
    router.push('/login')
  }).catch(() => {
    // User cancelled
  })
}

const saveDownloads = () => {
  localStorage.setItem('downloads', JSON.stringify(downloads.value))
}

onMounted(() => {
  const savedDownloads = localStorage.getItem('downloads')
  if (savedDownloads) {
    downloads.value = JSON.parse(savedDownloads)
  }
})
</script>

<style scoped>
.downloads-container {
  min-height: 100vh;
  background: #f5f7fa;
}

.el-header {
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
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
  color: #303133;
  font-size: 24px;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.el-main {
  padding: 20px;
}

.downloads-card {
  margin: 0 auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  color: #303133;
}
</style>
