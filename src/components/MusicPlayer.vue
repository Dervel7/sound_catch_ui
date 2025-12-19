<template>
  <div class="music-player-container">
    <el-container>
      <el-header>
        <div class="header-content">
          <h1>
            <el-icon :size="28" style="vertical-align: middle; margin-right: 10px">
              <Headset />
            </el-icon>
            Music Player
          </h1>
          <el-button type="primary" @click="navigateBack">
            <el-icon><ArrowLeft /></el-icon>
            Back to Dashboard
          </el-button>
        </div>
      </el-header>
      
      <el-main>
        <div class="player-layout">
          <!-- Playlist Section -->
          <div class="playlist-section">
            <el-card shadow="always" class="playlist-card">
              <template #header>
                <div class="playlist-header">
                  <h3>
                    <el-icon style="vertical-align: middle; margin-right: 8px">
                      <Tickets />
                    </el-icon>
                    Your Playlist
                  </h3>
                  <el-badge :value="musicFiles.length" type="primary" />
                </div>
              </template>
              
              <div class="playlist-content">
                <el-empty 
                  v-if="musicFiles.length === 0" 
                  description="No music files found. Upload some music to get started!"
                >
                  <el-button type="primary" @click="handleUpload">
                    <el-icon><Upload /></el-icon>
                    Upload Music
                  </el-button>
                </el-empty>
                
                <el-scrollbar v-else height="400px">
                  <div 
                    v-for="(track, index) in musicFiles" 
                    :key="index"
                    class="track-item"
                    :class="{ 'active': currentTrackIndex === index, 'playing': isPlaying && currentTrackIndex === index }"
                    @click="selectTrack(index)"
                  >
                    <div class="track-info">
                      <div class="track-number">{{ index + 1 }}</div>
                      <el-icon 
                        v-if="currentTrackIndex === index && isPlaying" 
                        class="playing-icon"
                        :size="20"
                      >
                        <VideoPlay />
                      </el-icon>
                      <el-icon 
                        v-else-if="currentTrackIndex === index" 
                        class="playing-icon"
                        :size="20"
                      >
                        <VideoPause />
                      </el-icon>
                      <div class="track-details">
                        <div class="track-title">{{ track.title }}</div>
                        <div class="track-artist">{{ track.artist || 'Unknown Artist' }}</div>
                      </div>
                    </div>
                    <div class="track-duration">{{ track.duration }}</div>
                  </div>
                </el-scrollbar>
              </div>
            </el-card>
          </div>

          <!-- Player Section -->
          <div class="player-section">
            <!-- Now Playing Card -->
            <el-card shadow="always" class="now-playing-card">
              <div class="album-art-container">
                <div class="album-art">
                  <el-icon v-if="!currentTrack" :size="120" color="#909399">
                    <Headset />
                  </el-icon>
                  <div v-else class="album-art-playing">
                    <el-icon :size="120" color="#409eff">
                      <Headset />
                    </el-icon>
                    <div class="sound-wave" v-if="isPlaying">
                      <div class="bar"></div>
                      <div class="bar"></div>
                      <div class="bar"></div>
                      <div class="bar"></div>
                      <div class="bar"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="track-info-main">
                <h2 class="current-title">{{ currentTrack?.title || 'No Track Selected' }}</h2>
                <p class="current-artist">{{ currentTrack?.artist || 'Select a track to play' }}</p>
              </div>

              <!-- Progress Bar -->
              <div class="progress-container">
                <span class="time-label">{{ formatTime(currentTime) }}</span>
                <el-slider 
                  v-model="currentTime" 
                  :max="duration"
                  :format-tooltip="formatTime"
                  @change="seekTo"
                  class="progress-slider"
                />
                <span class="time-label">{{ formatTime(duration) }}</span>
              </div>

              <!-- Controls -->
              <div class="controls">
                <el-button 
                  circle 
                  :icon="Refresh" 
                  size="large"
                  @click="toggleRepeat"
                  :type="repeatMode !== 'off' ? 'primary' : 'default'"
                >
                </el-button>
                
                <el-button 
                  circle 
                  :icon="DArrowLeft" 
                  size="large"
                  @click="previousTrack"
                  :disabled="!currentTrack"
                >
                </el-button>
                
                <el-button 
                  circle 
                  :icon="isPlaying ? VideoPause : VideoPlay" 
                  type="primary"
                  size="large"
                  class="play-button"
                  @click="togglePlay"
                  :disabled="!currentTrack"
                >
                </el-button>
                
                <el-button 
                  circle 
                  :icon="DArrowRight" 
                  size="large"
                  @click="nextTrack"
                  :disabled="!currentTrack"
                >
                </el-button>
                
                <el-button 
                  circle 
                  :icon="isShuffle ? Connection : Connection" 
                  size="large"
                  @click="toggleShuffle"
                  :type="isShuffle ? 'primary' : 'default'"
                >
                </el-button>
              </div>

              <!-- Volume Control -->
              <div class="volume-control">
                <el-icon :size="20" style="margin-right: 10px">
                  <component :is="volumeIcon" />
                </el-icon>
                <el-slider 
                  v-model="volume" 
                  :max="100"
                  @input="changeVolume"
                  style="width: 150px"
                />
              </div>
            </el-card>

            <!-- Visualizer Card -->
            <el-card shadow="always" class="visualizer-card">
              <template #header>
                <h4>Audio Visualizer</h4>
              </template>
              <div class="visualizer">
                <div v-for="n in 50" :key="n" class="visualizer-bar" :style="getVisualizerBarStyle(n)"></div>
              </div>
            </el-card>
          </div>
        </div>
      </el-main>
    </el-container>

    <!-- Hidden Audio Element -->
    <audio 
      ref="audioPlayer"
      @timeupdate="updateTime"
      @loadedmetadata="updateDuration"
      @ended="handleTrackEnd"
    ></audio>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  Headset, 
  ArrowLeft, 
  Tickets, 
  Upload, 
  VideoPlay, 
  VideoPause,
  DArrowLeft,
  DArrowRight,
  Refresh,
  Connection,
  Promotion,
  MuteNotification
} from '@element-plus/icons-vue'

const router = useRouter()

interface MusicTrack {
  title: string
  artist?: string
  duration: string
  url: string
  file?: File
}

// State
const musicFiles = ref<MusicTrack[]>([])
const currentTrackIndex = ref<number | null>(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(70)
const repeatMode = ref<'off' | 'one' | 'all'>('off')
const isShuffle = ref(false)
const audioPlayer = ref<HTMLAudioElement | null>(null)
const visualizerBars = ref<number[]>(Array(50).fill(0))

// Computed
const currentTrack = computed(() => {
  if (currentTrackIndex.value !== null && musicFiles.value[currentTrackIndex.value]) {
    return musicFiles.value[currentTrackIndex.value]
  }
  return null
})

const volumeIcon = computed(() => {
  if (volume.value === 0) return MuteNotification
  if (volume.value < 50) return Promotion
  return Promotion
})

// Methods
const navigateBack = () => {
  router.push('/dashboard')
}

const handleUpload = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'audio/*'
  input.multiple = true
  
  input.onchange = (e: Event) => {
    const target = e.target as HTMLInputElement
    const files = target.files
    if (files) {
      Array.from(files).forEach(file => {
        const url = URL.createObjectURL(file)
        const audio = new Audio(url)
        
        audio.onloadedmetadata = () => {
          const durationStr = formatTime(Math.floor(audio.duration))
          musicFiles.value.push({
            title: file.name.replace(/\.[^/.]+$/, ''),
            artist: 'Local File',
            duration: durationStr,
            url: url,
            file: file
          })
          
          if (musicFiles.value.length === 1) {
            selectTrack(0)
          }
        }
      })
      
      ElMessage.success(`Added ${files.length} track(s) to playlist`)
    }
  }
  
  input.click()
}

const selectTrack = (index: number) => {
  currentTrackIndex.value = index
  const track = musicFiles.value[index]
  
  if (audioPlayer.value && track) {
    audioPlayer.value.src = track.url
    audioPlayer.value.load()
    
    // Auto-play on selection
    setTimeout(() => {
      play()
    }, 100)
  }
}

const play = () => {
  if (audioPlayer.value && currentTrack.value) {
    audioPlayer.value.play()
    isPlaying.value = true
    startVisualizer()
  }
}

const pause = () => {
  if (audioPlayer.value) {
    audioPlayer.value.pause()
    isPlaying.value = false
  }
}

const togglePlay = () => {
  if (isPlaying.value) {
    pause()
  } else {
    play()
  }
}

const previousTrack = () => {
  if (currentTrackIndex.value !== null && currentTrackIndex.value > 0) {
    selectTrack(currentTrackIndex.value - 1)
  } else if (repeatMode.value === 'all' && musicFiles.value.length > 0) {
    selectTrack(musicFiles.value.length - 1)
  }
}

const nextTrack = () => {
  if (currentTrackIndex.value !== null) {
    if (isShuffle.value) {
      const randomIndex = Math.floor(Math.random() * musicFiles.value.length)
      selectTrack(randomIndex)
    } else if (currentTrackIndex.value < musicFiles.value.length - 1) {
      selectTrack(currentTrackIndex.value + 1)
    } else if (repeatMode.value === 'all') {
      selectTrack(0)
    }
  }
}

const handleTrackEnd = () => {
  if (repeatMode.value === 'one') {
    play()
  } else {
    nextTrack()
  }
}

const toggleRepeat = () => {
  const modes: Array<'off' | 'one' | 'all'> = ['off', 'one', 'all']
  const currentIndex = modes.indexOf(repeatMode.value)
  const nextMode = modes[(currentIndex + 1) % modes.length]
  if (nextMode) {
    repeatMode.value = nextMode
  }
  
  const messages = {
    'off': 'Repeat Off',
    'one': 'Repeat One',
    'all': 'Repeat All'
  }
  ElMessage.info(messages[repeatMode.value])
}

const toggleShuffle = () => {
  isShuffle.value = !isShuffle.value
  ElMessage.info(isShuffle.value ? 'Shuffle On' : 'Shuffle Off')
}

const seekTo = (value: number) => {
  if (audioPlayer.value) {
    audioPlayer.value.currentTime = value
  }
}

const changeVolume = (value: number) => {
  if (audioPlayer.value) {
    audioPlayer.value.volume = value / 100
  }
}

const updateTime = () => {
  if (audioPlayer.value) {
    currentTime.value = Math.floor(audioPlayer.value.currentTime)
  }
}

const updateDuration = () => {
  if (audioPlayer.value) {
    duration.value = Math.floor(audioPlayer.value.duration)
  }
}

const formatTime = (seconds: number): string => {
  if (isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Visualizer
let visualizerInterval: number | null = null

const startVisualizer = () => {
  if (visualizerInterval) return
  
  visualizerInterval = window.setInterval(() => {
    if (isPlaying.value) {
      visualizerBars.value = visualizerBars.value.map(() => 
        Math.random() * 100
      )
    }
  }, 100)
}

const stopVisualizer = () => {
  if (visualizerInterval) {
    clearInterval(visualizerInterval)
    visualizerInterval = null
  }
}

const getVisualizerBarStyle = (index: number) => {
  const height = isPlaying.value ? visualizerBars.value[index - 1] || 10 : 10
  return {
    height: `${height}%`,
    animationDelay: `${index * 0.02}s`
  }
}

// Lifecycle
onMounted(() => {
  // Load sample tracks (for demo purposes)
  // In a real app, you would load from user's downloads
  const sampleTracks: MusicTrack[] = [
    // Add your downloaded music files here
  ]
  
  musicFiles.value = sampleTracks
  
  // Set initial volume
  if (audioPlayer.value) {
    audioPlayer.value.volume = volume.value / 100
  }
})

watch(isPlaying, (playing) => {
  if (playing) {
    startVisualizer()
  } else {
    stopVisualizer()
  }
})

onUnmounted(() => {
  stopVisualizer()
  // Clean up object URLs
  musicFiles.value.forEach(track => {
    if (track.url.startsWith('blob:')) {
      URL.revokeObjectURL(track.url)
    }
  })
})
</script>

<style scoped>
.music-player-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.el-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 20px 40px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
}

.header-content h1 {
  margin: 0;
  color: #303133;
  font-size: 28px;
  font-weight: 600;
}

.el-main {
  padding: 20px;
}

.player-layout {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

/* Playlist Section */
.playlist-section {
  height: fit-content;
}

.playlist-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: none;
}

.playlist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.playlist-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.playlist-content {
  margin-top: 10px;
}

.track-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  margin-bottom: 8px;
  border-radius: 12px;
  background: #f5f7fa;
  cursor: pointer;
  transition: all 0.3s ease;
}

.track-item:hover {
  background: #e8f3ff;
  transform: translateX(5px);
}

.track-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.track-item.active .track-title,
.track-item.active .track-artist,
.track-item.active .track-duration {
  color: white;
}

.track-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.track-number {
  font-size: 14px;
  font-weight: 600;
  color: #909399;
  min-width: 25px;
}

.track-item.active .track-number {
  color: white;
}

.playing-icon {
  color: #409eff;
}

.track-item.active .playing-icon {
  color: white;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.track-details {
  flex: 1;
}

.track-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-artist {
  font-size: 13px;
  color: #909399;
}

.track-duration {
  font-size: 13px;
  color: #909399;
  font-weight: 500;
}

/* Player Section */
.player-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.now-playing-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: none;
  padding: 30px;
}

.album-art-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.album-art {
  width: 200px;
  height: 200px;
  border-radius: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 60px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
}

.album-art-playing {
  position: relative;
  animation: albumRotate 20s linear infinite;
}

@keyframes albumRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.sound-wave {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 5px;
  align-items: flex-end;
  height: 40px;
}

.sound-wave .bar {
  width: 4px;
  background: linear-gradient(to top, #667eea, #764ba2);
  border-radius: 2px;
  animation: wave 0.8s ease-in-out infinite;
}

.sound-wave .bar:nth-child(2) { animation-delay: 0.1s; }
.sound-wave .bar:nth-child(3) { animation-delay: 0.2s; }
.sound-wave .bar:nth-child(4) { animation-delay: 0.3s; }
.sound-wave .bar:nth-child(5) { animation-delay: 0.4s; }

@keyframes wave {
  0%, 100% { height: 10px; }
  50% { height: 30px; }
}

.track-info-main {
  text-align: center;
  margin-bottom: 20px;
}

.current-title {
  font-size: 22px;
  font-weight: 700;
  color: #303133;
  margin: 0 0 8px 0;
}

.current-artist {
  font-size: 15px;
  color: #909399;
  margin: 0;
}

.progress-container {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.time-label {
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  min-width: 45px;
}

.progress-slider {
  flex: 1;
}

.controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.play-button {
  width: 60px !important;
  height: 60px !important;
  font-size: 28px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
}

.play-button:hover {
  transform: scale(1.1);
  box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
}

.volume-control {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 12px;
}

/* Visualizer */
.visualizer-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: none;
}

.visualizer-card h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.visualizer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 80px;
  padding: 20px;
  background: linear-gradient(to top, rgba(102, 126, 234, 0.1), transparent);
  border-radius: 12px;
}

.visualizer-bar {
  flex: 1;
  margin: 0 2px;
  background: linear-gradient(to top, #667eea, #764ba2);
  border-radius: 4px 4px 0 0;
  transition: height 0.1s ease;
  min-height: 10px;
  animation: barMove 1s ease-in-out infinite;
}

@keyframes barMove {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

/* Responsive */
@media (max-width: 1200px) {
  .player-layout {
    grid-template-columns: 1fr;
  }
  
  .playlist-section {
    order: 2;
  }
  
  .player-section {
    order: 1;
  }
}

@media (max-width: 768px) {
  .el-header {
    padding: 15px 20px;
  }
  
  .header-content h1 {
    font-size: 20px;
  }
  
  .el-main {
    padding: 20px;
  }
  
  .album-art {
    width: 200px;
    height: 200px;
  }
  
  .current-title {
    font-size: 22px;
  }
  
  .current-artist {
    font-size: 16px;
  }
  
  .controls {
    gap: 10px;
  }
  
  .play-button {
    width: 60px !important;
    height: 60px !important;
    font-size: 28px;
  }
}
</style>
