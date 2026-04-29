<template>
  <div class="result-container">
    <div class="title-wrap">
      <!-- 标题 -->
      <h2 class="title">{{ $route.query.query }}</h2>
      <span class="sub-title">找到{{ songCount }}个结果</span>
    </div>
    <el-tabs v-model="activeIndex">
      <el-tab-pane label="歌曲" name="songs">
        <table class="el-table">
          <thead>
            <th></th>
            <th>音乐标题</th>
            <th>歌手</th>
            <th>专辑</th>
            <th>时长</th>
          </thead>
          <tbody>
            <tr
              class="el-table__row"
              v-for="(item, index) in songList"
              :key="index"
              @dblclick="playMusic(item.id)"
            >
              <td>{{ index + 1 }}</td>
              <td>
                <div class="song-wrap">
                  <div class="name-wrap">
                    <span>{{ item.name }}</span>
                    <!-- mv的图标 -->
                    <span v-if="item.mvid != 0" class="iconfont icon-mv"></span>
                  </div>
                  <span v-if="item.alias.length != 0">{{ item.alias[0] }}</span>
                </div>
              </td>
              <td>{{ item.artists[0].name }}</td>
              <td>{{ item.album.name }}</td>
              <td>{{ item.duration }}</td>
            </tr>
          </tbody>
        </table>
      </el-tab-pane>
      <el-tab-pane label="歌单" name="lists">
        <div class="items">
          <div
            class="item"
            v-for="(item, index) in playList"
            :key="index"
            @click="toPlayList(item.id)"
          >
            <div class="img-wrap">
              <div class="num-wrap">
                播放量:
                <span class="num">{{ item.playCount }}</span>
              </div>
              <img :src="item.coverImgUrl" alt="" />
              <span class="iconfont icon-play"></span>
            </div>
            <p class="name">{{ item.name }}</p>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane label="MV" name="mv">
        <div class="items mv">
          <div
            class="item"
            v-for="(item, index) in mvList"
            :key="index"
            @click="toMv(item.id)"
          >
            <div class="img-wrap">
              <img :src="item.cover" alt="" />
              <span class="iconfont icon-play"></span>
              <div class="num-wrap">
                <div class="iconfont icon-play"></div>
                <div class="num">{{ item.playCount }}</div>
              </div>
              <span class="time">02:43</span>
            </div>
            <div class="info-wrap">
              <div class="name">{{ item.name }}</div>
              <div class="singer">{{ item.artistName }}</div>
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 分页器 -->
    <el-pagination
      @current-change="handleCurrentChange"
      background
      layout="prev, pager, next"
      :total="total"
      :current-page="page"
      :page-size="10"
      :limit="limit"
    >
    </el-pagination>
  </div>
</template>

<script>
import mockService from '@/services/mockData.js';

export default {
  name: "result",
  data() {
    return {
      activeIndex: "songs",
      total: 0,
      page: 1,
      limit: 10,
      songList: [],
      playList: [],
      mvList: [],
      songCount: 0,
      type: 1,
    };
  },
  watch: {
    async activeIndex() {
      this.page = 1;
      switch (this.activeIndex) {
        case "songs":
          this.type = 1;
          break;
        case "lists":
          this.type = 1000;
          break;
        case "mv":
          this.type = 1004;
          break;
        default:
          break;
      }
      await this.performSearch();
    },
    '$route.query.query': {
      handler() {
        this.page = 1;
        this.performSearch();
      },
      immediate: false
    }
  },
  async created() {
    await this.performSearch();
  },
  methods: {
    async performSearch() {
      const keywords = this.$route.query.query;
      if (!keywords) return;
      
      try {
        if (this.type === 1) {
          const res = await mockService.searchSongs(keywords);
          this.songList = res.result.songs;
          this.songCount = res.result.songCount;
          this.total = res.result.songCount;
          this.formatSongDuration();
        } else if (this.type === 1000) {
          const res = await mockService.searchPlaylists(keywords);
          this.playList = res.result.playlists;
          this.total = res.result.playlistCount;
          this.formatPlayCount();
        } else if (this.type === 1004) {
          const res = await mockService.searchMVs(keywords);
          this.mvList = res.result.mvs;
          this.total = res.result.mvCount;
          this.formatMVPlayCount();
        }
      } catch (error) {
        console.error('搜索失败:', error);
      }
    },
    formatSongDuration() {
      for (let i = 0; i < this.songList.length; i++) {
        if (!this.songList[i].duration) {
          this.songList[i].duration = '03:30';
        }
        if (!this.songList[i].alias) {
          this.songList[i].alias = [];
        }
        if (!this.songList[i].mvid) {
          this.songList[i].mvid = 0;
        }
      }
    },
    formatPlayCount() {
      for (let i = 0; i < this.playList.length; i++) {
        if (this.playList[i].playCount > 100000) {
          this.playList[i].playCount =
            parseInt(this.playList[i].playCount / 10000) + "万";
        }
      }
    },
    formatMVPlayCount() {
      for (let i = 0; i < this.mvList.length; i++) {
        if (this.mvList[i].playCount > 100000) {
          this.mvList[i].playCount =
            parseInt(this.mvList[i].playCount / 10000) + "万";
        }
      }
    },
    async playMusic(id) {
      try {
        const res = await mockService.getSongUrl(id);
        let url = res.data[0].url;
        if (url) {
          this.$parent.musicUrl = url;
        }
      } catch (error) {
        console.error('获取播放地址失败:', error);
      }
    },
    toPlayList(id) {
      this.$router.push(`/playlist?id=${id}`);
    },
    toMv(id) {
      this.$router.push(`/mv?id=${id}`);
    },
    async handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.page = val;
      await this.performSearch();
    }
  },
};
</script>

<style scoped>
.result-container {
  padding: 20px 0;
}

.result-container .title-wrap {
  display: flex;
  align-items: baseline;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8e8e8;
}

.result-container .title-wrap .title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-right: 12px;
}

.result-container .title-wrap .sub-title {
  font-size: 14px;
  color: #999;
}

.result-container .el-tabs__nav-wrap::after {
  background-color: #e8e8e8;
}

.result-container .el-tabs__item {
  font-size: 16px;
  padding: 0 32px;
  height: 48px;
  line-height: 48px;
}

.result-container .el-tabs__item.is-active {
  color: #2c7be5;
  font-weight: 600;
}

.result-container .el-tabs__active-bar {
  background-color: #2c7be5;
  height: 3px;
}

.result-container .el-table {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.result-container .el-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #333;
  border-bottom: 1px solid #e8e8e8;
}

.result-container .el-table td {
  padding: 14px 0;
  border-bottom: 1px solid #f5f5f5;
}

.result-container .el-table tr:nth-child(2n) {
  background-color: #fafbfc;
}

.result-container .el-table tr:hover {
  background-color: #e8f4ff;
}

.result-container .el-table .song-wrap {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.result-container .el-table .song-wrap .name-wrap {
  display: flex;
  align-items: center;
}

.result-container .el-table .song-wrap > span:first-child {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.result-container .el-table .song-wrap > span:last-child {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}

.result-container .el-table .icon-mv {
  margin-left: 8px;
  color: #2c7be5;
  font-size: 16px;
}

.result-container .el-table td:nth-child(1) .cell {
  font-size: 14px;
  color: #666;
  font-weight: 500;
  text-align: center;
}

.result-container .items {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 20px;
  padding: 20px 0;
}

.result-container .items .item {
  width: calc(20% - 16px);
  min-width: 160px;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 8px;
  overflow: hidden;
}

.result-container .items .item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.result-container .items .item .img-wrap {
  width: 100%;
  position: relative;
  aspect-ratio: 1;
}

.result-container .items .item .img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.result-container .items .item .img-wrap .icon-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  color: #2c7be5;
  font-size: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  opacity: 0;
  transition: all 0.3s;
}

.result-container .items .item .img-wrap:hover .icon-play {
  opacity: 1;
}

.result-container .items .item .img-wrap .num-wrap {
  position: absolute;
  color: white;
  top: 8px;
  right: 8px;
  display: flex;
  align-items: center;
  font-size: 12px;
  padding: 4px 10px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 12px;
}

.result-container .items .item .img-wrap .num-wrap .icon-play {
  position: static;
  font-size: 11px;
  width: auto;
  height: auto;
  background: transparent;
  color: white;
  opacity: 1;
  transform: none;
  margin-right: 5px;
}

.result-container .items .item .name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-top: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.result-container .items.mv .item {
  width: calc(25% - 15px);
  min-width: 200px;
}

.result-container .items.mv .item .img-wrap {
  aspect-ratio: 16/9;
}

.result-container .items.mv .item .info-wrap {
  padding: 10px 0;
}

.result-container .items.mv .item .info-wrap .name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.result-container .items.mv .item .info-wrap .singer {
  font-size: 13px;
  color: #999;
}

.result-container .el-pagination {
  margin-top: 40px;
}
</style>
