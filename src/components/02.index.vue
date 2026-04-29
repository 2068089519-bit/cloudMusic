<template>
  <div class="index-container">
    <!-- 导航区域 -->
    <div class="nav" >
      <ul>
        <li>
          <router-link to="/discovery">
            <span class="iconfont icon-find-music"></span>
            发现音乐
          </router-link>
        </li>
        <li>
          <router-link to="/playlists">
            <span class="iconfont icon-music-list"></span>
            推荐歌单
          </router-link>
        </li>
        <li>
          <router-link to="/songs">
            <span class="iconfont icon-music"></span>
            最新音乐
          </router-link>
        </li>
        <li>
          <router-link to="/mvs">
            <span class="iconfont icon-mv"></span>
            最新MV
          </router-link>
        </li>
      </ul>
      
      <!-- 热门搜索标签 -->
      <div class="hot-tags-section">
        <h4 class="section-title">热门搜索</h4>
        <div class="tags-list">
          <span class="tag" v-for="(tag, index) in hotTags" :key="index" @click="searchTag(tag)">
            {{ tag }}
          </span>
        </div>
      </div>
      
      <!-- 每日推荐卡片 -->
      <div class="daily-card">
        <div class="card-header">
          <span class="iconfont icon-music"></span>
          <span>每日推荐</span>
        </div>
        <div class="card-content">
          <p class="card-desc">根据你的音乐偏好，为你精心推荐</p>
          <button class="card-btn" @click="goToDiscovery">立即查看</button>
        </div>
        <div class="card-footer">
          <span class="date-text">{{ todayDate }}</span>
        </div>
      </div>
    </div>
    <!-- 主题区域 -->
    <div class="main">
      <router-view :key="key"></router-view>
    </div>
    <!-- 播放标签 -->
    <div class="player">
      <audio :src="musicUrl" autoplay controls></audio>
    </div>
  </div>
</template>

<script>
export default {
  name: 'index',
  data() {
    return {
      musicUrl:"http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3",
      hotTags: ['周杰伦', '林俊杰', '陈奕迅', '邓紫棋', '流行', '经典', '伤感', '快乐']
    }
  },
  computed:{
    key(){
        return this.$route.path + Math.random();
    },
    todayDate() {
      const now = new Date();
      const month = now.getMonth() + 1;
      const day = now.getDate();
      return `${month}月${day}日`;
    }
  },
  methods: {
    searchTag(tag) {
      this.$router.push("/result?query=" + tag);
    },
    goToDiscovery() {
      this.$message({
        message: '已为您推荐今日音乐',
        type: 'success'
      });
      if (this.$route.path !== '/discovery') {
        this.$router.push("/discovery").catch(err => {
          console.log('导航已取消或重复:', err);
        });
      }
    }
  }

};
</script>

<style >
/* 热门搜索标签区域 */
.hot-tags-section {
  margin-top: 30px;
  padding: 0 20px;
}

.hot-tags-section .section-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.hot-tags-section .tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.hot-tags-section .tags-list .tag {
  padding: 6px 12px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 16px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.hot-tags-section .tags-list .tag:hover {
  background: #e8f4ff;
  color: #2c7be5;
  border-color: #2c7be5;
}

/* 每日推荐卡片 */
.daily-card {
  margin: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 16px;
  color: #fff;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.daily-card .card-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.daily-card .card-header .iconfont {
  font-size: 18px;
  margin-right: 8px;
}

.daily-card .card-header span:last-child {
  font-size: 15px;
  font-weight: 600;
}

.daily-card .card-content {
  margin-bottom: 12px;
}

.daily-card .card-desc {
  font-size: 12px;
  opacity: 0.9;
  margin-bottom: 12px;
  line-height: 1.5;
}

.daily-card .card-btn {
  width: 100%;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 20px;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.daily-card .card-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}

.daily-card .card-footer {
  text-align: center;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.daily-card .card-footer .date-text {
  font-size: 11px;
  opacity: 0.8;
}
</style>
