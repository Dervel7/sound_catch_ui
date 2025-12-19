<template>
  <router-view />
</template>

<script setup lang="ts">
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom Message Box Styling */
.custom-message-box {
  border-radius: 20px !important;
  padding: 30px !important;
  background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%) !important;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3) !important;
  border: 3px solid transparent !important;
  background-clip: padding-box !important;
}

.custom-message-box .el-message-box__header {
  padding-bottom: 20px !important;
}

.custom-message-box .el-message-box__title {
  font-size: 28px !important;
  font-weight: bold !important;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.custom-message-box .el-message-box__content {
  font-size: 18px !important;
  color: #606266 !important;
  padding: 20px 0 !important;
}

.custom-message-box .el-message-box__btns {
  padding-top: 20px !important;
  display: flex !important;
  gap: 15px !important;
  justify-content: center !important;
}

.custom-confirm-button {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%) !important;
  border: none !important;
  padding: 12px 30px !important;
  border-radius: 25px !important;
  font-weight: bold !important;
  font-size: 16px !important;
  text-transform: uppercase !important;
  letter-spacing: 1px !important;
  transition: all 0.3s ease !important;
  box-shadow: 0 4px 15px rgba(245, 87, 108, 0.4) !important;
}

.custom-confirm-button:hover {
  transform: translateY(-2px) scale(1.05) !important;
  box-shadow: 0 6px 20px rgba(245, 87, 108, 0.6) !important;
}

.custom-cancel-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  border: none !important;
  padding: 12px 30px !important;
  border-radius: 25px !important;
  font-weight: bold !important;
  font-size: 16px !important;
  text-transform: uppercase !important;
  letter-spacing: 1px !important;
  transition: all 0.3s ease !important;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4) !important;
  color: white !important;
}

.custom-cancel-button:hover {
  transform: translateY(-2px) scale(1.05) !important;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6) !important;
}

/* Custom Message Styling */
.custom-message {
  border-radius: 15px !important;
  padding: 15px 20px !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2) !important;
}

/* Make all message boxes draggable appear more fun */
.el-message-box.is-draggable .el-message-box__header {
  cursor: move !important;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%) !important;
  border-radius: 17px 17px 0 0 !important;
  margin: -30px -30px 0 -30px !important;
  padding: 20px 30px !important;
}
</style>
