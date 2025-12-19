<template>
  <div class="signup-container">
    <div class="signup-card">
      <div class="card-header">
        <div class="logo-circle">
          <el-icon :size="45"><UserFilled /></el-icon>
        </div>
        <h2>Create Account</h2>
        <p>Join us to start downloading videos</p>
      </div>
      
      <el-form
        ref="signupFormRef"
        :model="signupForm"
        :rules="rules"
        class="signup-form"
        @keyup.enter="handleSignup"
      >
        <div class="form-row">
          <div class="form-item-wrapper half">
            <el-form-item prop="name">
              <el-input
                v-model="signupForm.name"
                placeholder="First Name"
                size="large"
                autocomplete="off"
                class="custom-input"
              />
            </el-form-item>
          </div>
          <div class="form-item-wrapper half">
            <el-form-item prop="surname">
              <el-input
                v-model="signupForm.surname"
                placeholder="Last Name"
                size="large"
                autocomplete="off"
                class="custom-input"
              />
            </el-form-item>
          </div>
        </div>

        <div class="form-item-wrapper">
          <el-form-item prop="username">
            <el-input
              v-model="signupForm.username"
              placeholder="Choose username"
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
          <el-form-item prop="email">
            <el-input
              v-model="signupForm.email"
              placeholder="Email address"
              size="large"
              autocomplete="off"
              class="custom-input"
            >
              <template #prefix>
                <el-icon color="#667eea"><Message /></el-icon>
              </template>
            </el-input>
          </el-form-item>
        </div>
        
        <div class="form-item-wrapper">
          <el-form-item prop="password">
            <el-input
              v-model="signupForm.password"
              type="password"
              placeholder="Password"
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
          @click="handleSignup"
          :loading="loading"
          size="large"
          class="signup-button"
        >
          <span v-if="!loading">Sign Up</span>
          <span v-else>Creating account...</span>
        </el-button>
      </el-form>
      
      <div class="signup-footer">
        <p>Already have an account? <span class="link-text" @click="navigateToLogin">Sign in here</span></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { User, Lock, Message, UserFilled } from '@element-plus/icons-vue'

const router = useRouter()
const signupFormRef = ref<FormInstance>()
const loading = ref(false)

interface SignupForm {
  name: string
  surname: string
  username: string
  email: string
  password: string
}

const signupForm = reactive<SignupForm>({
  name: '',
  surname: '',
  username: '',
  email: '',
  password: ''
})

const validateUsername = (rule: any, value: any, callback: any) => {
  if (!value) {
    callback(new Error('Please input username'))
  } else if (value.length < 3) {
    callback(new Error('Username must be at least 3 characters'))
  } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
    callback(new Error('Username can only contain letters, numbers, and underscores'))
  } else {
    callback()
  }
}

const rules = reactive<FormRules<SignupForm>>({
  name: [
    { required: true, message: 'Please input first name', trigger: 'blur' },
    { min: 2, message: 'Name must be at least 2 characters', trigger: 'blur' }
  ],
  surname: [
    { required: true, message: 'Please input last name', trigger: 'blur' },
    { min: 2, message: 'Surname must be at least 2 characters', trigger: 'blur' }
  ],
  username: [
    { required: true, validator: validateUsername, trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'Please input email', trigger: 'blur' },
    { type: 'email', message: 'Please input a valid email', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please input password', trigger: 'blur' },
    { min: 4, message: 'Password must be at least 4 characters', trigger: 'blur' }
  ]
})

const handleSignup = async () => {
  if (!signupFormRef.value) return

  await signupFormRef.value.validate((valid, fields) => {
    if (valid) {
      loading.value = true
      
      // Simulate account creation
      setTimeout(() => {
        loading.value = false
        
        // Save user data to localStorage (in real app, this would be API call)
        const users = JSON.parse(localStorage.getItem('appUsers') || '[]')
        
        // Check if username or email already exists
        const userExists = users.some((u: any) => 
          u.username === signupForm.username || u.email === signupForm.email
        )
        
        if (userExists) {
          ElMessage.error('Username or email already exists!')
          return
        }
        
        const newUser = {
          id: users.length + 1,
          name: signupForm.name,
          surname: signupForm.surname,
          username: signupForm.username,
          email: signupForm.email,
          password: signupForm.password,
          role: 'User'
        }
        
        users.push(newUser)
        localStorage.setItem('appUsers', JSON.stringify(users))
        
        ElMessage({
          message: 'Account created successfully! Please login',
          type: 'success',
          duration: 3000
        })
        
        router.push('/login')
      }, 1500)
    } else {
      // Show specific error messages for each field
      if (fields?.name) {
        ElMessage.error('Please check your first name')
      } else if (fields?.surname) {
        ElMessage.error('Please check your last name')
      } else if (fields?.username) {
        ElMessage.error('Please check your username')
      } else if (fields?.email) {
        ElMessage.error('Please check your email')
      } else if (fields?.password) {
        ElMessage.error('Please check your password')
      } else {
        ElMessage.error('Please fill in all required fields')
      }
    }
  })
}

const navigateToLogin = () => {
  router.push('/login')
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

.signup-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradient 15s ease infinite;
  padding: 20px 0;
}

.signup-card {
  width: 100%;
  max-width: 500px;
  margin: 20px;
  padding: 35px 35px;
  border-radius: 30px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.98);
  transition: all 0.4s ease;
  border: 3px solid rgba(255, 255, 255, 0.3);
}

.signup-card:hover {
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

.signup-form {
  margin-top: 0;
}

.form-row {
  display: flex;
  gap: 15px;
}

.form-item-wrapper {
  margin-bottom: 18px;
}

.form-item-wrapper.half {
  flex: 1;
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

.signup-button {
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

.signup-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

.signup-button:active {
  transform: translateY(0px);
}

.signup-footer {
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid rgba(0, 0, 0, 0.05);
}

.signup-footer p {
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
