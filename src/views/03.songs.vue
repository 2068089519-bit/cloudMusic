<template>
  <div class="songs-container">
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
        <th></th>
        <th></th>
        <th>音乐标题</th>
        <th>歌手</th>
        <th>专辑</th>
        <th>时长</th>
      </thead>
      <tbody>
        <tr class="el-table__row" v-for="(item,index) in list" :key="index">
          <td>{{index+1}}</td>
          <td>
            <div class="img-wrap">
              <img :src="item.album.picUrl" alt="" />
              <span class="iconfont icon-play" @click="play(item.id)"></span>
            </div>
          </td>
          <td>
            <div class="song-wrap">
              <div class="name-wrap">
                <span>{{item.name}}</span>
                <span class="iconfont icon-mv"></span>
              </div>
              <span>{{item.album.name}}</span>
            </div>
          </td>
          <td>{{item.artists[0].name}}</td>
          <td>{{item.album.name}}</td>
          <td>{{item.duration}}</td>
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
        const res = await mockService.getSongDetail([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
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
}

.songs-container .el-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #333;
  border-bottom: 1px solid #e8e8e8;
}

.songs-container .el-table th > .cell {
  font-size: 14px;
}

.songs-container .el-table td {
  padding: 12px 0;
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
