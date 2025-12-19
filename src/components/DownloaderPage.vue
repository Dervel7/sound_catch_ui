<template>
  <div class="downloader-container">
    <el-container>
      <el-header>
        <div class="header-content">
          <h1>YouTube Downloader</h1>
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
        <el-card class="downloader-card">
          <template #header>
            <div class="card-header">
              <h3>Download Videos</h3>
            </div>
          </template>
          
          <el-tabs v-model="activeTab" type="card">
            <el-tab-pane label="Single Link" name="single">
              <el-form :model="linkForm" label-position="top">
                <el-form-item label="YouTube Video URL">
                  <el-input
                    v-model="linkForm.url"
                    placeholder="Enter YouTube video URL"
                    :prefix-icon="Link"
                  >
                    <template #append>
                      <el-button
                        type="primary"
                        @click="handleAddLink"
                        :disabled="!linkForm.url"
                      >
                        Add Link
                      </el-button>
                    </template>
                  </el-input>
                </el-form-item>
              </el-form>
            </el-tab-pane>
            
            <el-tab-pane label="Upload File" name="file">
              <el-upload
                ref="uploadRef"
                class="upload-demo"
                drag
                :auto-upload="false"
                :on-change="handleFileChange"
                :limit="1"
                accept=".txt"
              >
                <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                <div class="el-upload__text">
                  Drop file here or <em>click to upload</em>
                </div>
                <template #tip>
                  <div class="el-upload__tip">
                    Upload a .txt file with YouTube links (one per line)
                  </div>
                </template>
              </el-upload>
              
              <el-button
                v-if="uploadedFile"
                type="primary"
                @click="handleProcessFile"
                style="margin-top: 20px; width: 100%"
              >
                Process File
              </el-button>
            </el-tab-pane>
          </el-tabs>
          
          <el-divider />
          
          <div v-if="links.length > 0" class="links-section">
            <h4>Links Queue ({{ links.length }})</h4>
            <el-scrollbar height="300px">
              <el-space direction="vertical" :fill="true" style="width: 100%">
                <el-card
                  v-for="(link, index) in links"
                  :key="index"
                  class="link-item"
                  shadow="hover"
                >
                  <div class="link-content">
                    <div class="link-info">
                      <el-icon><VideoCamera /></el-icon>
                      <span class="link-text">{{ link }}</span>
                    </div>
                    <el-button
                      type="danger"
                      size="small"
                      circle
                      @click="removeLink(index)"
                      :icon="Delete"
                    />
                  </div>
                </el-card>
              </el-space>
            </el-scrollbar>
            
            <el-button
              type="success"
              size="large"
              @click="handleDownloadAll"
              :loading="downloading"
              style="width: 100%; margin-top: 20px"
            >
              <el-icon><Download /></el-icon>
              Download All ({{ links.length }})
            </el-button>
          </div>
          
          <el-empty
            v-else
            description="No links added yet"
            :image-size="100"
          />
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { UploadInstance, UploadFile } from 'element-plus'
import {
  Link,
  UploadFilled,
  VideoCamera,
  Delete,
  Download
} from '@element-plus/icons-vue'

const router = useRouter()
const activeTab = ref('single')
const uploadRef = ref<UploadInstance>()
const uploadedFile = ref<File | null>(null)
const downloading = ref(false)

interface LinkForm {
  url: string
}

const linkForm = reactive<LinkForm>({
  url: ''
})

const links = ref<string[]>([])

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

const handleAddLink = () => {
  if (!linkForm.url) {
    ElMessage.warning('Please enter a valid URL')
    return
  }
  
  // Basic YouTube URL validation
  const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/
  if (!youtubeRegex.test(linkForm.url)) {
    ElMessage.error('Please enter a valid YouTube URL')
    return
  }
  
  if (links.value.includes(linkForm.url)) {
    ElMessage.warning('This link is already in the queue')
    return
  }
  
  links.value.push(linkForm.url)
  linkForm.url = ''
  ElMessage.success('Link added successfully')
}

const handleFileChange = (uploadFile: UploadFile) => {
  uploadedFile.value = uploadFile.raw as File
  ElMessage.success(`File "${uploadFile.name}" selected`)
}

const handleProcessFile = async () => {
  if (!uploadedFile.value) {
    ElMessage.warning('Please upload a file first')
    return
  }
  
  try {
    const text = await uploadedFile.value.text()
    const fileLinks = text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
    
    if (fileLinks.length === 0) {
      ElMessage.warning('No valid links found in the file')
      return
    }
    
    // Add only unique links
    let addedCount = 0
    fileLinks.forEach(link => {
      if (!links.value.includes(link)) {
        links.value.push(link)
        addedCount++
      }
    })
    
    ElMessage.success(`Added ${addedCount} links from file`)
    uploadedFile.value = null
    uploadRef.value?.clearFiles()
  } catch (error) {
    ElMessage.error('Failed to read file')
  }
}

const removeLink = (index: number) => {
  links.value.splice(index, 1)
  ElMessage.info('Link removed')
}

const handleDownloadAll = () => {
  if (links.value.length === 0) {
    ElMessage.warning('No links to download')
    return
  }
  
  downloading.value = true
  
  // Simulate download process
  setTimeout(() => {
    downloading.value = false
    ElMessage.success(`Started downloading ${links.value.length} videos`)
    // In a real app, you would send these links to your backend
    console.log('Downloading links:', links.value)
  }, 2000)
}
</script>

<style scoped>
.downloader-container {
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

.header-actions {
  display: flex;
  gap: 10px;
}

.el-main {
  padding: 30px 20px;
}

.downloader-card {
  max-width: 900px;
  margin: 0 auto;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

:deep(.el-button) {
  border-radius: 20px;
  font-weight: 600;
}

.card-header h3 {
  margin: 0;
  color: #303133;
}

.upload-demo {
  width: 100%;
}

.links-section {
  margin-top: 20px;
}

.links-section h4 {
  margin: 0 0 15px 0;
  color: #606266;
}

.link-item {
  margin-bottom: 10px;
}

.link-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.link-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.link-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #409eff;
}

:deep(.el-upload-dragger) {
  padding: 40px;
}

:deep(.el-icon--upload) {
  font-size: 67px;
  color: #409eff;
  margin-bottom: 16px;
}
</style>
