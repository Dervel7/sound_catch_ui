<template>
  <div class="user-management-container">
    <el-container>
      <el-header>
        <div class="header-content">
          <h1>User Management</h1>
          <div class="header-actions">
            <el-button @click="navigateTo('/dashboard')">
              Back to Dashboard
            </el-button>
            <el-button type="primary" @click="handleAddUser" :icon="Plus">
              Add New User
            </el-button>
            <el-button type="danger" @click="handleLogout">
              Logout
            </el-button>
          </div>
        </div>
      </el-header>
      
      <el-main>
        <el-card class="user-table-card">
          <el-table 
            :data="filteredUsers" 
            style="width: 100%"
            stripe
            :default-sort="{ prop: 'name', order: 'ascending' }"
          >
            <el-table-column prop="id" label="ID" width="80" sortable />
            <el-table-column prop="name" label="Name" width="150" sortable />
            <el-table-column prop="surname" label="Surname" width="150" sortable />
            <el-table-column prop="email" label="Email" min-width="200" sortable />
            <el-table-column prop="role" label="Role" width="150" sortable>
              <template #default="{ row }">
                <el-tag 
                  :type="getRoleTagType(row.role)"
                  effect="dark"
                >
                  {{ row.role }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="Actions" width="180" fixed="right">
              <template #default="{ row }">
                <el-button 
                  size="small" 
                  type="primary" 
                  @click="handleEdit(row)"
                  :icon="Edit"
                />
                <el-button 
                  size="small" 
                  type="danger" 
                  @click="handleDelete(row)"
                  :icon="Delete"
                  :disabled="row.role === 'SuperAdmin'"
                />
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-main>
    </el-container>

    <!-- Add/Edit User Dialog -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditing ? 'Edit User' : 'Add New User'"
      width="500px"
    >
      <el-form 
        ref="userFormRef" 
        :model="userForm" 
        :rules="rules" 
        label-width="100px"
      >
        <el-form-item label="Name" prop="name">
          <el-input v-model="userForm.name" placeholder="Enter name" autocomplete="off" />
        </el-form-item>
        <el-form-item label="Surname" prop="surname">
          <el-input v-model="userForm.surname" placeholder="Enter surname" autocomplete="off" />
        </el-form-item>
        <el-form-item label="Email" prop="email">
          <el-input v-model="userForm.email" placeholder="Enter email" autocomplete="off" />
        </el-form-item>
        <el-form-item label="Role" prop="role">
          <el-select v-model="userForm.role" placeholder="Select role" style="width: 100%">
            <el-option label="SuperAdmin" value="SuperAdmin" />
            <el-option label="Admin" value="Admin" />
            <el-option label="User" value="User" />
            <el-option label="Guest" value="Guest" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="handleSave">
            {{ isEditing ? 'Update' : 'Create' }}
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'
import usersData from '../data/users.json'

const router = useRouter()
const userFormRef = ref<FormInstance>()
const dialogVisible = ref(false)
const isEditing = ref(false)

interface User {
  id: number
  name: string
  surname: string
  email: string
  role: 'SuperAdmin' | 'Admin' | 'User' | 'Guest'
}

interface UserForm {
  id?: number
  name: string
  surname: string
  email: string
  role: string
}

const users = ref<User[]>([...usersData as User[]])
const filteredUsers = ref<User[]>([...usersData as User[]])

const userForm = reactive<UserForm>({
  name: '',
  surname: '',
  email: '',
  role: 'User'
})

const rules = reactive<FormRules<UserForm>>({
  name: [
    { required: true, message: 'Please input name', trigger: 'blur' },
    { min: 2, message: 'Name must be at least 2 characters', trigger: 'blur' }
  ],
  surname: [
    { required: true, message: 'Please input surname', trigger: 'blur' },
    { min: 2, message: 'Surname must be at least 2 characters', trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'Please input email', trigger: 'blur' },
    { type: 'email', message: 'Please input a valid email', trigger: 'blur' }
  ],
  role: [
    { required: true, message: 'Please select a role', trigger: 'change' }
  ]
})

const getRoleTagType = (role: string) => {
  switch (role) {
    case 'SuperAdmin':
      return 'danger'
    case 'Admin':
      return 'warning'
    case 'User':
      return 'success'
    case 'Guest':
      return 'info'
    default:
      return ''
  }
}

const handleAddUser = () => {
  isEditing.value = false
  Object.assign(userForm, {
    name: '',
    surname: '',
    email: '',
    role: 'User'
  })
  dialogVisible.value = true
}

const handleEdit = (user: User) => {
  isEditing.value = true
  Object.assign(userForm, { ...user })
  dialogVisible.value = true
}

const handleDelete = (user: User) => {
  ElMessageBox.confirm(
    `Are you sure you want to delete ${user.name} ${user.surname}?`,
    'Delete User',
    {
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      type: 'warning'
    }
  ).then(() => {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
      users.value.splice(index, 1)
      filteredUsers.value = [...users.value]
      ElMessage.success('User deleted successfully')
    }
  }).catch(() => {
    // User cancelled
  })
}

const handleSave = async () => {
  if (!userFormRef.value) return

  await userFormRef.value.validate((valid) => {
    if (valid) {
      if (isEditing.value) {
        // Update existing user
        const index = users.value.findIndex(u => u.id === userForm.id)
        if (index > -1) {
          users.value[index] = { ...userForm } as User
          filteredUsers.value = [...users.value]
          ElMessage.success('User updated successfully')
        }
      } else {
        // Add new user
        const newUser: User = {
          id: Math.max(...users.value.map(u => u.id)) + 1,
          name: userForm.name,
          surname: userForm.surname,
          email: userForm.email,
          role: userForm.role as User['role']
        }
        users.value.push(newUser)
        filteredUsers.value = [...users.value]
        ElMessage.success('User created successfully')
      }
      dialogVisible.value = false
    } else {
      ElMessage.error('Please fill in all required fields correctly')
    }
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
</script>

<style scoped>
.user-management-container {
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

.user-table-card {
  margin: 0 auto;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
