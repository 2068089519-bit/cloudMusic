<template>
  <div class="discovery-container">
    <!-- 轮播图 -->
    <el-carousel class="" :interval="4000" type="card">
      <el-carousel-item v-for="(item,index) in banners" :key="index">
        <img :src="item.imageUrl"  />
      </el-carousel-item>
    </el-carousel>
    <!-- 推荐歌单 -->
    <div class="recommend">
      <h3 class="title">
        推荐歌单
      </h3>
      <div class="items">
        <div class="item" v-for="(item,index) in list" :key="index" @click="toPlayList(item.id)">
          <div class="img-wrap">
            <div class="desc-wrap">
              <span class="desc">{{item.copywriter}}</span>
            </div>
            <img :src="item.picUrl" alt="" />
            <span class="iconfont icon-play"></span>
          </div>
          <p class="name">{{item.name}}</p>
        </div>
   
      </div>
    </div>
    <!-- 最新音乐 -->
    <div class="news">
      <h3 class="title">
        最新音乐
      </h3>
      <div class="items">
        <div class="item" v-for="(item,index) in songs" :key="index">
          <div class="img-wrap">
            <img :src="item.picUrl"/>
            <span @click="play(item.id)" class="iconfont icon-play"></span>
          </div>
          <div class="song-wrap">
            <div class="song-name">{{item.name}}}</div>
            <div class="singer">{{item.song.artists[0].name}}</div>
          </div>
        </div>
        
       
      </div>
    </div>
    <!-- 推荐MV -->
    <div class="mvs">
      <h3 class="title">推荐MV</h3>
      <div class="items">
        <div class="item" v-for="(item,index) in mv" :key="index" @click="toMv(item.id)">
          <div class="img-wrap">
            <img :src="item.picUrl" alt="" />
            <span class="iconfont icon-play"></span>
            <div class="num-wrap">
              <div class="iconfont icon-play"></div>
              <div class="num">{{item.playCount}}</div>
            </div>
          </div>
          <div class="info-wrap">
            <div class="name">{{item.name}}</div>
            <div class="singer">{{item.artistName}}</div>
          </div>
        </div>
        
      
      </div>
    </div>
  </div>
</template>

<script>
import mockService from '@/services/mockData.js';

export default {
  name: 'discovery',
  data(){
    return {
      //轮播图
      banners:[],
      //推荐歌单
      list:[],
      //最新歌曲
      songs:[],
      //推荐mv
      mv:[]
    }
  },
  async created(){
    await this.loadData();
  },
  methods:{
    async loadData() {
      try {
        const [bannersRes, playlistsRes, songsRes, mvRes] = await Promise.all([
          mockService.getBanners(),
          mockService.getPersonalized(12),
          mockService.getNewSongs(),
          mockService.getPersonalizedMV()
        ]);
        
        this.banners = bannersRes.banners;
        this.list = playlistsRes.result;
        this.songs = songsRes.result;
        this.mv = mvRes.result;
      } catch (error) {
        console.error('加载数据失败:', error);
      }
    },
    //播放
    async play(id){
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
     //点击歌单详情id
    toPlayList(id){
      this.$router.push(`/playlist?id=${id}`)
    },
     //去mv详情
    toMv(id){
      this.$router.push(`/mv?id=${id}`)
    }
  }
}
</script>

<style scoped>
.discovery-container .recommend .items {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 20px;
}

.discovery-container .recommend .items .item {
  width: calc(16.666% - 17px);
  min-width: 160px;
  margin: 0;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 8px;
}

.discovery-container .recommend .items .item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.discovery-container .recommend .items .item .img-wrap img {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
}

.discovery-container .news .items {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  height: auto;
  padding-left: 0;
  gap: 10px;
}

.discovery-container .news .items .item {
  height: 80px;
  width: calc(25% - 8px);
  min-width: 200px;
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  background: #fafafa;
  transition: all 0.3s;
}

.discovery-container .news .items .item:hover {
  background: #e8f4ff;
}

.discovery-container .news .items .item .img-wrap img {
  width: 60px;
  height: 60px;
  border-radius: 6px;
}

.discovery-container .mvs .items {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 20px;
}

.discovery-container .mvs .items .item {
  width: calc(25% - 15px);
  min-width: 220px;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 8px;
  overflow: hidden;
}

.discovery-container .mvs .items .item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.discovery-container .mvs .items .item .img-wrap img {
  width: 100%;
  height: auto;
  aspect-ratio: 16/9;
  object-fit: cover;
  border-radius: 8px;
}

.discovery-container .title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  padding-left: 8px;
  color: #333;
  border-left: 3px solid #2c7be5;
}

.discovery-container .el-carousel__container {
  height: 280px;
  margin-bottom: 30px;
  border-radius: 12px;
  overflow: hidden;
}

.discovery-container .el-carousel__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0;
}
</style>
