<template>
  <div class="mvs-container">
    <div class="filter-wrap">
      <div class="seciton-wrap">
        <span class="section-type">地区:</span>
        <ul class="tabs-wrap">
          <li class="tab">
            <span class="title" :class="{active:area=='全部'}" @click="area='全部'">全部</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:area=='内地'}" @click="area='内地'">内地</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:area=='港台'}" @click="area='港台'">港台</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:area=='欧美'}" @click="area='欧美'">欧美</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:area=='日本'}" @click="area='日本'">日本</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:area=='韩国'}" @click="area='韩国'">韩国</span>
          </li>
        </ul>
      </div>
      <div class="type-wrap">
        <span class="type-type">类型:</span>
        <ul class="tabs-wrap">
          <li class="tab">
            <span class="title" :class="{active:type=='全部'}" @click="type='全部'">全部</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:type=='官方版'}" @click="type='官方版'">官方版</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:type=='原声'}" @click="type='原声'">原声</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:type=='现场版'}" @click="type='现场版'">现场版</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:type=='网易出品'}" @click="type='网易出品'">网易出品</span>
          </li>
        </ul>
      </div>
      <div class="order-wrap">
        <span class="order-type">排序:</span>
        <ul class="tabs-wrap">
          <li class="tab">
            <span class="title" :class="{active:order=='上升最快'}" @click="order='上升最快'">上升最快</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:order=='最热'}" @click="order='最热'">最热</span>
          </li>
          <li class="tab">
            <span class="title" :class="{active:order=='最新'}" @click="order='最新'">最新</span>
          </li>
        </ul>
      </div>
    </div>
    <!-- mv容器 -->
    <!-- 推荐MV -->
    <div class="mvs">
      <div class="items">
        <div class="item"  v-for="(item,index) in list" :key="index" @click="toMv(item.id)">
          <div class="img-wrap">
            <img :src="item.cover" alt="" />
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
      <!-- 分页器 -->
      <el-pagination
        @current-change="handleCurrentChange"
        background
        layout="prev, pager, next"
        :total="total"
        :current-page="page"
        :page-size="8"
        :limit="limit"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import mockService from '@/services/mockData.js';

export default {
  name: 'mvs',
  data() {
    return {
      total: 20,
      page: 1,
      limit: 8,
      area: '全部',
      type: '全部',
      order: '上升最快',
      list: []
    }
  },
  watch: {
    async area() {
      this.page = 1;
      await this.getMvList();
    },
    async type() {
      this.page = 1;
      await this.getMvList();
    },
    async order() {
      this.page = 1;
      await this.getMvList();
    }
  },
  async created() {
    await this.getMvList();
  },
  methods: {
    async getMvList() {
      try {
        const res = await mockService.getMVList(
          this.area,
          this.type,
          this.order,
          this.limit,
          (this.page - 1) * this.limit
        );
        
        this.list = res.data;
        this.total = res.count;
        
        for (let i = 0; i < this.list.length; i++) {
          if (this.list[i].playCount > 100000) {
            this.list[i].playCount = parseInt(this.list[i].playCount / 10000) + '万';
          }
        }
      } catch (error) {
        console.error('加载MV数据失败:', error);
      }
    },
    toMv(id) {
      this.$router.push(`/mv?id=${id}`)
    },
    async handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.page = val;
      await this.getMvList();
    }
  }
}
</script>

<style scoped>
.mvs-container .filter-wrap {
  background: #fafbfc;
  border-radius: 12px;
  padding: 20px 24px;
  margin-bottom: 30px;
}

.mvs-container .filter-wrap > div {
  margin-bottom: 20px;
  vertical-align: baseline;
  display: flex;
  align-items: center;
}

.mvs-container .filter-wrap > div:last-child {
  margin-bottom: 0;
}

.mvs-container .filter-wrap > div span {
  font-size: 14px;
  height: 100%;
}

.mvs-container .filter-wrap > div span.section-type,
.mvs-container .filter-wrap > div span.type-type,
.mvs-container .filter-wrap > div span.order-type {
  color: #666;
  font-weight: 500;
  margin-right: 16px;
  min-width: 50px;
}

.mvs-container .filter-wrap > div ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mvs-container .filter-wrap > div ul li:not(:last-child) {
  border-right: none;
}

.mvs-container .filter-wrap > div span.title {
  margin: 0;
  color: #666;
  cursor: pointer;
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 13px;
  transition: all 0.3s;
}

.mvs-container .filter-wrap > div span.title:hover {
  background-color: #f0f7ff;
  color: #2c7be5;
}

.mvs-container .filter-wrap > div span.title.active {
  color: #2c7be5;
  background-color: #e8f4ff;
  border-radius: 16px;
}

.mvs-container .mvs .items {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 20px;
}

.mvs-container .mvs .items .item {
  width: calc(25% - 15px);
  min-width: 220px;
  cursor: pointer;
  margin-right: 0;
  margin-bottom: 0;
  transition: all 0.3s;
  border-radius: 12px;
  overflow: hidden;
}

.mvs-container .mvs .items .item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.mvs-container .mvs .items .item .img-wrap {
  width: 100%;
  position: relative;
  aspect-ratio: 16/9;
}

.mvs-container .mvs .items .item .img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.mvs-container .mvs .items .item .img-wrap .num-wrap {
  position: absolute;
  color: white;
  top: 8px;
  right: 8px;
  display: flex;
  align-content: center;
  font-size: 13px;
  padding: 4px 10px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 12px;
}

.mvs-container .mvs .items .item .img-wrap .num-wrap .icon-play {
  font-size: 11px;
  display: flex;
  align-items: center;
  margin-right: 5px;
}

.mvs-container .mvs .items .item .info-wrap {
  padding: 12px 8px;
}

.mvs-container .mvs .items .item .info-wrap .name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mvs-container .mvs .items .item .info-wrap .singer {
  font-size: 13px;
  color: #999;
}

.mvs-container .el-pagination {
  margin-top: 40px;
}
</style>
