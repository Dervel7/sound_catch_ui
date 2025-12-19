<template>
  <div class="login-container">
    <div class="login-card">
      <div class="card-header">
        <div class="logo-circle">
          <el-icon :size="45"><VideoCamera /></el-icon>
        </div>
        <h2>Video Downloader</h2>
        <p>Sign in to access your downloads</p>
      </div>
      
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="rules"
        class="login-form"
        @keyup.enter="handleLogin"
      >
        <div class="form-item-wrapper">
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="Enter username"
              size="large"
              autocomplete="off"
              class="custom-input"
            >
              <template #prefix>
                <el-icon color="#667eea"><User /></el-icon>
              </template>
            </el-input>
          </el-form-item>
        </div>
        
        <div class="form-item-wrapper">
          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="Enter password"
              size="large"
              show-password
              autocomplete="new-password"
              class="custom-input"
            >
              <template #prefix>
                <el-icon color="#667eea"><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>
        </div>
        
        <el-button
          type="primary"
          @click="handleLogin"
          :loading="loading"
          size="large"
          class="login-button"
        >
          <span v-if="!loading">Sign In</span>
          <span v-else>Signing in...</span>
        </el-button>
      </el-form>
      
      <div class="login-footer">
        <p>Don't have an account? <span class="link-text" @click="navigateToSignup">Sign up here</span></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { User, Lock, VideoCamera } from '@element-plus/icons-vue'

const router = useRouter()
const loginFormRef = ref<FormInstance>()
const loading = ref(false)

interface LoginForm {
  username: string
  password: string
}

const loginForm = reactive<LoginForm>({
  username: '',
  password: ''
})

const rules = reactive<FormRules<LoginForm>>({
  username: [
    { required: true, message: 'Please input username', trigger: 'blur' },
    { min: 3, max: 20, message: 'Length should be 3 to 20', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please input password', trigger: 'blur' },
    { min: 4, message: 'Password must be at least 4 characters', trigger: 'blur' }
  ]
})

const navigateToSignup = () => {
  router.push('/signup')
}

const handleLogin = async () => {
  if (!loginFormRef.value) return

  await loginFormRef.value.validate((valid, fields) => {
    if (valid) {
      loading.value = true
      
      // Check credentials
      setTimeout(() => {
        loading.value = false
        
        // Check against saved users first
        const savedUsers = JSON.parse(localStorage.getItem('appUsers') || '[]')
        const user = savedUsers.find((u: any) => 
          (u.username === loginForm.username || u.email === loginForm.username) && 
          u.password === loginForm.password
        )
        
        // Fallback to default user
        if (user || (loginForm.username === 'tkal' && loginForm.password === '1234qwer')) {
          const userData = user ? {
            name: user.username,
            role: user.role
          } : {
            name: loginForm.username,
            role: 'SuperAdmin'
          }
          localStorage.setItem('currentUser', JSON.stringify(userData))
          
          ElMessage.success('Login successful!')
          router.push('/dashboard')
        } else {
          ElMessage.error('Invalid username/email or password')
        }
      }, 1000)
    } else {
      // Show specific error messages for each field
      if (fields?.username) {
        ElMessage.error('Please check your username')
      } else if (fields?.password) {
        ElMessage.error('Please check your password')
      } else {
        ElMessage.error('Please fill in all required fields')
      }
    }
  })
}
</script>

<style scoped>
@keyframes gradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradient 15s ease infinite;
}

.login-card {
  width: 100%;
  max-width: 420px;
  margin: 20px;
  padding: 35px 35px;
  border-radius: 30px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.98);
  transition: all 0.4s ease;
  border: 3px solid rgba(255, 255, 255, 0.3);
}

.login-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.5);
}

.card-header {
  text-align: center;
  margin-bottom: 30px;
}

.logo-circle {
  width: 80px;
  height: 80px;
  margin: 0 auto 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
  animation: pulse 2s ease-in-out infinite;
  color: white;
}

.logo-circle .el-icon {
  font-size: 45px;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
  }
}

.card-header h2 {
  margin: 0 0 10px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 28px;
  font-weight: 900;
  letter-spacing: -1px;
}

.card-header p {
  margin: 0;
  color: #909399;
  font-size: 15px;
  font-weight: 500;
}

.login-form {
  margin-top: 0;
}

.form-item-wrapper {
  margin-bottom: 18px;
}

:deep(.el-form-item) {
  margin-bottom: 0;
}

.custom-input {
  border-radius: 15px;
}

:deep(.custom-input .el-input__wrapper) {
  border-radius: 15px;
  padding: 12px 18px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

:deep(.custom-input .el-input__wrapper:hover) {
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
  border: 2px solid rgba(102, 126, 234, 0.3);
}

:deep(.custom-input .el-input__wrapper.is-focus) {
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  border: 2px solid #667eea;
}

:deep(.custom-input input) {
  font-size: 16px;
  font-weight: 500;
}

.login-button {
  width: 100%;
  height: 50px;
  margin-top: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 15px;
  font-weight: 900;
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 2px;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
}

.login-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

.login-button:active {
  transform: translateY(0px);
}

.login-footer {
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid rgba(0, 0, 0, 0.05);
}

.login-footer p {
  color: #909399;
  font-size: 15px;
  font-weight: 500;
}

.link-text {
  color: #667eea;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.link-text:hover {
  color: #764ba2;
  text-decoration: underline;
}
</style>
