<template>
  <div class="top-container">
    <div class="left-box">
      <div class="logo-wrap">
        <img src="https://picsum.photos/seed/kugou-logo/100/100" alt="酷狗音乐" class="logo" />
        <span class="site-name">酷狗音乐</span>
      </div>
    </div>
    <div class="right-box">
      <div class="search-container" @click="showSearchPanel = true">
        <div class="el-input el-input--small el-input--prefix">
          <input
            type="text"
            autocomplete="off"
            placeholder="搜索歌手、歌曲、歌单"
            class="el-input__inner"
            v-model="inputValue"
            @keyup.enter="toResult"
            @focus="showSearchPanel = true"
            @input="handleInput"
          />
          <span class="el-input__prefix">
            <i class="el-input__icon el-icon-search"></i>
          </span>
        </div>
      </div>
      
      <!-- 搜索弹窗 -->
      <div class="search-panel" v-if="showSearchPanel" @mouseleave="hideSearchPanel">
        <div class="panel-tabs">
          <span class="tab" :class="{active: searchType === 'hotSongs'}" @click="searchType = 'hotSongs'">热榜歌曲</span>
          <span class="tab" :class="{active: searchType === 'hotArtists'}" @click="searchType = 'hotArtists'">热榜歌手</span>
        </div>
        
        <div class="panel-content">
          <!-- 历史搜索 -->
          <div class="history-section" v-if="searchHistory.length > 0">
            <h4 class="section-title">历史搜索</h4>
            <div class="history-list">
              <span 
                class="history-item" 
                v-for="(item, index) in searchHistory" 
                :key="index"
                @mouseenter="fillToInput(item)"
                @mouseleave="clearTempValue"
                @click="searchFromHistory(item)"
              >{{ item }}</span>
            </div>
          </div>
          
          <!-- 热榜歌曲 -->
          <div class="hot-section" v-if="searchType === 'hotSongs'">
            <h4 class="section-title">热榜歌曲 TOP 10</h4>
            <div class="hot-list">
              <div 
                class="hot-item" 
                v-for="item in hotSongs" 
                :key="item.id"
                @mouseenter="fillToInput(item.name)"
                @mouseleave="clearTempValue"
                @click="searchFromHot(item.name)"
              >
                <span class="rank" :class="{'top-three': item.rank <= 3}">{{ item.rank }}</span>
                <span class="name">{{ item.name }}</span>
                <span class="artist">{{ item.artists[0].name }}</span>
              </div>
            </div>
          </div>
          
          <!-- 热榜歌手 -->
          <div class="hot-section" v-if="searchType === 'hotArtists'">
            <h4 class="section-title">热榜歌手 TOP 10</h4>
            <div class="hot-artists-list">
              <div 
                class="artist-item" 
                v-for="item in hotArtists" 
                :key="item.id"
                @mouseenter="fillToInput(item.name)"
                @mouseleave="clearTempValue"
                @click="searchFromHot(item.name)"
              >
                <span class="rank" :class="{'top-three': item.rank <= 3}">{{ item.rank }}</span>
                <span class="artist-name">{{ item.name }}</span>
                <span class="artist-info">歌曲: {{ item.songCount }} | 粉丝: {{ item.fans }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import mockService from '@/services/mockData.js';

export default {
  name: "top",
  data() {
    return {
      inputValue: "",
      showSearchPanel: false,
      searchType: "hotSongs",
      searchHistory: [],
      hotSongs: [],
      hotArtists: [],
      tempValue: ""
    };
  },
  created() {
    this.loadHotData();
    this.loadSearchHistory();
  },
  methods: {
    handleLogoError(event) {
      event.target.style.display = 'none';
    },
    async loadHotData() {
      try {
        const songsRes = await mockService.getHotSongs();
        const artistsRes = await mockService.getHotArtists();
        this.hotSongs = songsRes.hotSongs;
        this.hotArtists = artistsRes.hotArtists;
      } catch (error) {
        console.error('加载热榜数据失败:', error);
      }
    },
    loadSearchHistory() {
      const history = localStorage.getItem('searchHistory');
      if (history) {
        this.searchHistory = JSON.parse(history);
      }
    },
    saveSearchHistory(keyword) {
      if (!keyword || keyword.trim() === '') return;
      
      const index = this.searchHistory.indexOf(keyword);
      if (index > -1) {
        this.searchHistory.splice(index, 1);
      }
      this.searchHistory.unshift(keyword);
      
      if (this.searchHistory.length > 10) {
        this.searchHistory = this.searchHistory.slice(0, 10);
      }
      
      localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
    },
    fillToInput(value) {
      this.tempValue = this.inputValue;
      this.inputValue = value;
    },
    clearTempValue() {
      if (this.tempValue !== "") {
        this.inputValue = this.tempValue;
      }
      this.tempValue = "";
    },
    hideSearchPanel() {
      setTimeout(() => {
        this.showSearchPanel = false;
      }, 200);
    },
    searchFromHistory(keyword) {
      this.inputValue = keyword;
      this.toResult();
    },
    searchFromHot(keyword) {
      this.inputValue = keyword;
      this.toResult();
    },
    handleInput() {
      // 可以在这里实现实时搜索建议
    },
    toResult() {
      if (this.inputValue == "") {
        this.$message({
          message: "搜索内容不能为空！",
          type: "warning",
        });
      } else {
        this.saveSearchHistory(this.inputValue);
        this.showSearchPanel = false;
        this.$router.push("/result?query=" + this.inputValue);
      }
    },
  },
};
</script>

<style scoped>
.logo-wrap {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.logo {
  width: 36px;
  height: 36px;
  margin-right: 8px;
}

.site-name {
  position: static !important;
  margin-left: 0 !important;
  font-size: 20px;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 2px;
}

.search-container {
  position: relative;
}

.search-panel {
  position: absolute;
  top: 100%;
  right: 0;
  width: 450px;
  max-height: 400px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  margin-top: 8px;
  overflow: hidden;
}

.panel-tabs {
  display: flex;
  border-bottom: 1px solid #e8e8e8;
  padding: 0 16px;
}

.tab {
  padding: 12px 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: all 0.3s;
}

.tab:hover {
  color: #2c7be5;
}

.tab.active {
  color: #2c7be5;
  font-weight: 500;
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 2px;
  background: #2c7be5;
}

.panel-content {
  padding: 16px;
  max-height: 330px;
  overflow-y: auto;
}

.section-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 12px;
}

.history-section {
  margin-bottom: 20px;
}

.history-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.history-item {
  padding: 6px 14px;
  background: #f5f7fa;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.history-item:hover {
  background: #e8f4ff;
  color: #2c7be5;
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hot-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.hot-item:hover {
  background: #f5f7fa;
}

.hot-item .rank {
  width: 24px;
  font-size: 14px;
  font-weight: 600;
  color: #999;
  margin-right: 12px;
}

.hot-item .rank.top-three {
  color: #2c7be5;
}

.hot-item .name {
  flex: 1;
  font-size: 14px;
  color: #333;
  margin-right: 12px;
}

.hot-item .artist {
  font-size: 13px;
  color: #999;
}

.hot-artists-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.artist-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.artist-item:hover {
  background: #f5f7fa;
}

.artist-item .rank {
  width: 24px;
  font-size: 14px;
  font-weight: 600;
  color: #999;
  margin-right: 12px;
}

.artist-item .rank.top-three {
  color: #2c7be5;
}

.artist-item .artist-name {
  flex: 1;
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-right: 12px;
}

.artist-item .artist-info {
  font-size: 12px;
  color: #999;
}

.el-input__inner {
  width: 280px;
  border-radius: 20px;
  padding-left: 36px;
  padding-right: 16px;
  border: 1px solid #e0e0e0;
  transition: all 0.3s;
}

.el-input__inner:focus {
  border-color: #2c7be5;
  box-shadow: 0 0 0 2px rgba(44, 123, 229, 0.1);
}

.el-input--prefix .el-input__prefix {
  left: 12px;
}

.el-input__icon {
  color: #999;
}

/* 滚动条样式 */
.panel-content::-webkit-scrollbar {
  width: 6px;
}

.panel-content::-webkit-scrollbar-thumb {
  background: #dcdcdc;
  border-radius: 3px;
}

.panel-content::-webkit-scrollbar-thumb:hover {
  background: #c0c0c0;
}
</style>
