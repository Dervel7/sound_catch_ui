import { defineStore } from 'pinia'

export const useApiStore = defineStore('api', {
  state: () => ({
    // Empty string uses the same origin (proxy handles forwarding to backend)
    baseURL: ''
  }),
  
  getters: {
    getBaseURL: (state) => state.baseURL
  },
  
  actions: {
    setBaseURL(url: string) {
      this.baseURL = url
    }
  }
})
