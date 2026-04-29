<template>
  <div class="songs-container">
    <!-- 页面标题区域 -->
    <div class="page-header">
      <h2 class="page-title">最新音乐</h2>
      <p class="page-desc">发现最新热门歌曲，紧跟音乐潮流</p>
    </div>
    
    <!-- 统计信息栏 -->
    <div class="stats-bar">
      <div class="stat-item">
        <span class="stat-icon iconfont icon-music"></span>
        <div class="stat-info">
          <span class="stat-value">{{ list.length }}</span>
          <span class="stat-label">首歌曲</span>
        </div>
      </div>
      <div class="stat-item">
        <span class="stat-icon iconfont icon-music-list"></span>
        <div class="stat-info">
          <span class="stat-value">{{ currentCategoryName }}</span>
          <span class="stat-label">当前分类</span>
        </div>
      </div>
      <div class="stat-item">
        <span class="stat-icon iconfont icon-play"></span>
        <div class="stat-info">
          <span class="stat-value">{{ totalDuration }}</span>
          <span class="stat-label">总时长</span>
        </div>
      </div>
    </div>
    
    <div class="tab-bar">
      <span class="item" :class="{active:tag=='0'}" @click="tag='0'">全部</span>
      <span class="item" :class="{active:tag=='7'}" @click="tag='7'">华语</span>
      <span class="item" :class="{active:tag=='96'}" @click="tag='96'">欧美</span>
      <span class="item" :class="{active:tag=='8'}" @click="tag='8'">日本</span>
      <span class="item" :class="{active:tag=='16'}" @click="tag='16'">韩国</span>
    </div>
    <!-- 底部的table -->
    <table class="el-table playlit-table">
      <thead>
        <tr>
          <th class="col-index"></th>
          <th class="col-cover"></th>
          <th class="col-title">音乐标题</th>
          <th class="col-artist">歌手</th>
          <th class="col-album">专辑</th>
          <th class="col-duration">时长</th>
        </tr>
      </thead>
      <tbody>
        <tr class="el-table__row" v-for="(item,index) in list" :key="index">
          <td class="col-index">{{index+1}}</td>
          <td class="col-cover">
            <div class="img-wrap">
              <img :src="item.album.picUrl" alt="" />
              <span class="iconfont icon-play" @click="play(item.id)"></span>
            </div>
          </td>
          <td class="col-title">
            <div class="song-wrap">
              <div class="name-wrap">
                <span>{{item.name}}</span>
                <span class="iconfont icon-mv"></span>
              </div>
              <span>{{item.album.name}}</span>
            </div>
          </td>
          <td class="col-artist">{{item.artists[0].name}}</td>
          <td class="col-album">{{item.album.name}}</td>
          <td class="col-duration">{{item.duration}}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import mockService from '@/services/mockData.js';

export default {
  name: 'songs',
  data() {
    return {
      list: [],
      tag: '0'
    };
  },
  computed: {
    currentCategoryName() {
      const categoryMap = {
        '0': '全部',
        '7': '华语',
        '96': '欧美',
        '8': '日本',
        '16': '韩国'
      };
      return categoryMap[this.tag] || '全部';
    },
    totalDuration() {
      let totalSeconds = 0;
      for (let i = 0; i < this.list.length; i++) {
        const duration = this.list[i].duration;
        if (duration) {
          const parts = duration.split(':');
          if (parts.length === 2) {
            totalSeconds += parseInt(parts[0]) * 60 + parseInt(parts[1]);
          }
        }
      }
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      if (hours > 0) {
        return `${hours}小时${minutes}分钟`;
      }
      return `${minutes}分钟`;
    }
  },
  watch: {
    async tag() {
      console.log(this.tag);
      await this.loadSongs();
    }
  },
  async created() {
    await this.loadSongs();
  },
  methods: {
    async loadSongs() {
      try {
        const res = await mockService.getSongsByTag(this.tag);
        this.list = res.songs;
        this.formatDuration();
      } catch (error) {
        console.error('加载歌曲数据失败:', error);
      }
    },
    formatDuration() {
      for (let i = 0; i < this.list.length; i++) {
        if (!this.list[i].duration) {
          this.list[i].duration = '03:30';
        }
      }
    },
    async play(id) {
      try {
        const res = await mockService.getSongUrl(id);
        let url = res.data[0].url;
        if (url) {
          this.$parent.musicUrl = url;
        }
      } catch (error) {
        console.error('获取播放地址失败:', error);
      }
    }
  }
}
</script>

<style scoped>
/* 页面标题区域 */
.songs-container .page-header {
  margin-bottom: 24px;
}

.songs-container .page-header .page-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
}

.songs-container .page-header .page-desc {
  font-size: 14px;
  color: #999;
}

/* 统计信息栏 */
.songs-container .stats-bar {
  display: flex;
  gap: 20px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.songs-container .stats-bar .stat-item {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  padding: 16px 24px;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  transition: all 0.3s;
  min-width: 160px;
}

.songs-container .stats-bar .stat-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.songs-container .stats-bar .stat-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #2c7be5 0%, #4a9eff 100%);
  border-radius: 12px;
  color: #fff;
  font-size: 20px;
  margin-right: 16px;
}

.songs-container .stats-bar .stat-info {
  display: flex;
  flex-direction: column;
}

.songs-container .stats-bar .stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.songs-container .stats-bar .stat-label {
  font-size: 13px;
  color: #999;
  margin-top: 2px;
}

.songs-container .tab-bar {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 20px;
  gap: 8px;
}

.songs-container .tab-bar .item {
  font-size: 14px;
  color: #666;
  margin-right: 0;
  cursor: pointer;
  padding: 8px 20px;
  border-radius: 20px;
  transition: all 0.3s;
}

.songs-container .tab-bar .item:hover {
  background-color: #f5f7fa;
  color: #333;
}

.songs-container .tab-bar .item.active {
  color: #2c7be5;
  background-color: #e8f4ff;
}

.songs-container .el-table {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  width: 100%;
  table-layout: fixed;
}

.songs-container .el-table th,
.songs-container .el-table td {
  padding: 12px 8px;
  text-align: left;
  vertical-align: middle;
}

.songs-container .el-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #333;
  border-bottom: 1px solid #e8e8e8;
}

.songs-container .el-table .col-index {
  width: 60px;
  text-align: center;
}

.songs-container .el-table .col-cover {
  width: 90px;
  text-align: center;
}

.songs-container .el-table .col-title {
  width: 320px;
}

.songs-container .el-table .col-artist {
  width: 180px;
}

.songs-container .el-table .col-album {
  width: 200px;
}

.songs-container .el-table .col-duration {
  width: 100px;
}

.songs-container .el-table th > .cell {
  font-size: 14px;
}

.songs-container .el-table td {
  border-bottom: 1px solid #f5f5f5;
}

.songs-container .el-table tr:nth-child(2n) {
  background-color: #fafbfc;
}

.songs-container .el-table tr:hover {
  background-color: #e8f4ff;
}

.songs-container .el-table .img-wrap {
  position: relative;
  width: 60px;
  height: 60px;
}

.songs-container .el-table .img-wrap img {
  width: 60px;
  height: 60px;
  border-radius: 6px;
  object-fit: cover;
}

.songs-container .el-table .img-wrap .icon-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 28px;
  height: 28px;
  color: #2c7be5;
  font-size: 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  opacity: 0;
  transition: all 0.3s;
}

.songs-container .el-table .img-wrap:hover .icon-play {
  opacity: 1;
}

.songs-container .el-table .song-wrap {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

.songs-container .el-table .song-wrap > span:first-child {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.songs-container .el-table .song-wrap > span:last-child {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}

.songs-container .el-table td:nth-child(1) .cell {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.songs-container .el-table td:nth-child(4) .cell,
.songs-container .el-table td:nth-child(5) .cell,
.songs-container .el-table td:nth-child(6) .cell {
  font-size: 13px;
  color: #666;
}
</style>
