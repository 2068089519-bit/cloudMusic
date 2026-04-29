<template>
  <div class="playlists-container">
    <!-- 同步 -->
    <div class="top-card">
      <div class="icon-wrap">
        <img :src="topList.coverImgUrl" alt="" />
      </div>
      <div class="content-wrap">
        <div class="tag">精品歌单</div>
        <div class="title">
          {{topList.name}}
        </div>
        <div class="info">
         {{topList.description}}
        </div>
      </div>
      <img :src="topList.coverImgUrl" alt="" class="bg" />
      <div class="bg-mask"></div>
    </div>
    <div class="tab-container">
      <!-- tab栏 顶部 -->
      <div class="tab-bar">
        <span class="item" :class="{active:tag=='全部'}"   @click="tag='全部'"  >全部</span>
        <span class="item" :class="{active:tag=='欧美'}"   @click="tag='欧美'"  >欧美</span>
        <span class="item" :class="{active:tag=='华语'}"   @click="tag='华语'"  >华语</span>
        <span class="item" :class="{active:tag=='流行'}"    @click="tag='流行'" >流行</span>
        <span class="item" :class="{active:tag=='说唱'}"   @click="tag='说唱'"  >说唱</span>
        <span class="item" :class="{active:tag=='摇滚'}"    @click="tag='摇滚'" >摇滚</span>
        <span class="item" :class="{active:tag=='民谣'}"   @click="tag='民谣'"  >民谣</span>
        <span class="item" :class="{active:tag=='电子'}"   @click="tag='电子'"  >电子</span>
        <span class="item" :class="{active:tag=='轻音乐'}"  @click="tag='轻音乐'" >轻音乐</span>
        <span class="item" :class="{active:tag=='影视原声'}" @click="tag='影视原声'">影视原声</span>
        <span class="item" :class="{active:tag=='ACG'}" @click="tag='ACG'">ACG</span>
        <span class="item" :class="{active:tag=='怀旧'}"   @click="tag='怀旧'" >怀旧</span>
        <span class="item" :class="{active:tag=='治愈'}"  @click="tag='治愈'"  >治愈</span>
        <span class="item" :class="{active:tag=='旅行'}"  @click="tag='旅行'"  >旅行</span>
      </div>
      <!-- tab的内容区域 -->
      <div class="tab-content">
        <div class="items">
          <div class="item"  v-for="(item,index) in playList" :key="index"  @click="toPlayList(item.id)">
            <div class="img-wrap">
              <div class="num-wrap">
                播放量:
                <span class="num">{{item.playCount}}</span>
              </div>
              <img :src="item.coverImgUrl"  />
              <span class="iconfont icon-play"></span>
            </div>
            <p class="name">{{item.name}}</p>
          </div>
    
        </div>
      </div>
    </div>
    <!-- 分页器 
          total 总条数
          current-page 当前页
          page-size 每页多少条数
          current-change页码改变事件
    -->
    <el-pagination
      @current-change="handleCurrentChange"
      background
      layout="prev, pager, next"
      :total="total"
      :current-page="page"
      :page-size="10"
    >
    </el-pagination>
  </div>
</template>

<script>
import mockService from '@/services/mockData.js';

export default {
  name: 'recommend',
  data() {
    return {
      total: 0,
      page: 1,
      topList: {},
      playList: [],
      tag: "全部"
    }
  },
  watch: {
    async tag() {
      console.log(this.tag);
      this.page = 1;
      await this.loadAllData();
    }
  },
  async created() {
    await this.loadAllData();
  },
  methods: {
    toPlayList(id) {
      this.$router.push(`/playlist?id=${id}`)
    },
    async loadAllData() {
      try {
        const [topRes, listRes] = await Promise.all([
          mockService.getHighqualityPlaylist(this.tag, 1),
          mockService.getTopPlaylist(this.tag, 12, (this.page - 1) * 12)
        ]);
        
        if (topRes.playlists && topRes.playlists.length > 0) {
          this.topList = topRes.playlists[0];
        }
        this.total = listRes.total;
        this.playList = listRes.playlists;
      } catch (error) {
        console.error('加载歌单数据失败:', error);
      }
    },
    async handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.page = val;
      await this.loadAllData();
    }
  }
};
</script>

<style scoped>
.playlists-container .tab-container .tab-bar {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.playlists-container .tab-container .tab-bar .item {
  font-size: 14px;
  color: #666;
  margin-right: 0;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s;
}

.playlists-container .tab-container .tab-bar .item:hover {
  background-color: #f5f7fa;
  color: #333;
}

.playlists-container .tab-container .tab-bar .item.active {
  color: #2c7be5;
  background-color: #e8f4ff;
}

.playlists-container .tab-container .tab-content .items {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: flex-start;
}

.playlists-container .tab-container .tab-content .items .item {
  width: calc(16.666% - 17px);
  min-width: 160px;
  margin: 0;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 8px;
}

.playlists-container .tab-container .tab-content .items .item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.playlists-container .tab-container .tab-content .items .item .img-wrap img {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
}

.playlists-container .top-card {
  padding: 24px;
  height: 220px;
  display: flex;
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  margin-bottom: 30px;
}

.playlists-container .top-card .icon-wrap {
  margin-right: 24px;
  z-index: 1;
}

.playlists-container .top-card .icon-wrap img {
  width: 170px;
  height: 170px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.playlists-container .top-card .content-wrap {
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.playlists-container .top-card .content-wrap .tag {
  color: #ffd700;
  border: 1px solid #ffd700;
  width: 90px;
  height: 26px;
  text-align: center;
  border-radius: 13px;
  font-size: 14px;
  line-height: 26px;
  cursor: pointer;
  margin-bottom: 12px;
  background: rgba(255, 215, 0, 0.1);
}

.playlists-container .top-card .content-wrap .title {
  color: white;
  padding-top: 0;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 12px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.playlists-container .top-card .content-wrap .info {
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  padding-top: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-height: 1.6;
}
</style>
