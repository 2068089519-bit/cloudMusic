// Mock数据服务 - 包含真实的音乐数据

// 歌手数据
export const artists = [
  { id: 1, name: "周杰伦", avatar: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", briefDesc: "华语流行音乐天王", albumSize: 15, mvSize: 50 },
  { id: 2, name: "林俊杰", avatar: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg", briefDesc: "新加坡华语流行歌手", albumSize: 14, mvSize: 40 },
  { id: 3, name: "薛之谦", avatar: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", briefDesc: "华语流行歌手、音乐制作人", albumSize: 12, mvSize: 35 },
  { id: 4, name: "陈奕迅", avatar: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg", briefDesc: "香港流行音乐歌手", albumSize: 20, mvSize: 60 },
  { id: 5, name: "邓紫棋", avatar: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg", briefDesc: "香港创作型女歌手", albumSize: 8, mvSize: 30 },
  { id: 6, name: "薛之谦", avatar: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", briefDesc: "华语流行歌手", albumSize: 12, mvSize: 35 },
  { id: 7, name: "华晨宇", avatar: "https://p1.music.126.net/6y8y6X6y8y6Xy8X6y8y6A==/109951164866368835.jpg", briefDesc: "华语流行男歌手", albumSize: 6, mvSize: 25 },
  { id: 8, name: "毛不易", avatar: "https://p1.music.126.net/8y6Xy8X6y8y6X6y8y6X6A==/109951165201065668.jpg", briefDesc: "中国内地流行乐男歌手", albumSize: 5, mvSize: 20 },
  { id: 9, name: "周深", avatar: "https://p1.music.126.net/6y8y6X6y8y6Xy8X6y8y6A==/109951164866368835.jpg", briefDesc: "中国内地男歌手", albumSize: 4, mvSize: 18 },
  { id: 10, name: "张艺兴", avatar: "https://p1.music.126.net/8y6Xy8X6y8y6X6y8y6X6A==/109951165201065668.jpg", briefDesc: "中国内地流行乐男歌手", albumSize: 7, mvSize: 30 }
];

// 歌曲数据
export const songs = [
  { id: 1, name: "晴天", artists: [{ id: 1, name: "周杰伦" }], album: { id: 1, name: "叶惠美", picUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg" }, duration: "04:29", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 2, name: "七里香", artists: [{ id: 1, name: "周杰伦" }], album: { id: 2, name: "七里香", picUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg" }, duration: "04:59", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 3, name: "江南", artists: [{ id: 2, name: "林俊杰" }], album: { id: 3, name: "第二天堂", picUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg" }, duration: "04:06", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 4, name: "演员", artists: [{ id: 3, name: "薛之谦" }], album: { id: 4, name: "绅士", picUrl: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg" }, duration: "04:21", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 5, name: "十年", artists: [{ id: 4, name: "陈奕迅" }], album: { id: 5, name: "黑白灰", picUrl: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg" }, duration: "03:25", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 6, name: "光年之外", artists: [{ id: 5, name: "邓紫棋" }], album: { id: 6, name: "光年之外", picUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg" }, duration: "03:55", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 7, name: "消愁", artists: [{ id: 8, name: "毛不易" }], album: { id: 7, name: "平凡的一天", picUrl: "https://p1.music.126.net/6y8y6X6y8y6Xy8X6y8y6A==/109951164866368835.jpg" }, duration: "04:35", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 8, name: "大鱼", artists: [{ id: 9, name: "周深" }], album: { id: 8, name: "大鱼", picUrl: "https://p1.music.126.net/8y6Xy8X6y8y6X6y8y6X6A==/109951165201065668.jpg" }, duration: "05:14", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 9, name: "烟火里的尘埃", artists: [{ id: 7, name: "华晨宇" }], album: { id: 9, name: "卡西莫多的礼物", picUrl: "https://p1.music.126.net/6y8y6X6y8y6Xy8X6y8y6A==/109951164866368835.jpg" }, duration: "04:15", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 10, name: "像我这样的人", artists: [{ id: 8, name: "毛不易" }], album: { id: 10, name: "平凡的一天", picUrl: "https://p1.music.126.net/8y6Xy8X6y8y6X6y8y6X6A==/109951165201065668.jpg" }, duration: "03:50", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 11, name: "告白气球", artists: [{ id: 1, name: "周杰伦" }], album: { id: 11, name: "周杰伦的床边故事", picUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg" }, duration: "03:36", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" },
  { id: 12, name: "可惜没如果", artists: [{ id: 2, name: "林俊杰" }], album: { id: 12, name: "新地球", picUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg" }, duration: "05:12", url: "http://m7.music.126.net/20200303182550/8aa5971b1630d1527a922ccd2b97f392/ymusic/035d/0109/520e/478f86cc9f6c6539f7c8ed3e06c1bf8e.mp3" }
];

// 歌单数据
export const playlists = [
  { id: 1, name: "经典华语老歌回忆", coverImgUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", playCount: 12580000, description: "精选华语乐坛经典老歌，每一首都是回忆", tag: "华语", creator: { nickname: "音乐达人", avatarUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg" }, createTime: "2024-01-15", trackCount: 50 },
  { id: 2, name: "治愈系轻音乐合集", coverImgUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg", playCount: 8920000, description: "适合工作学习时聆听的轻音乐", tag: "轻音乐", creator: { nickname: "治愈系", avatarUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg" }, createTime: "2024-02-20", trackCount: 45 },
  { id: 3, name: "运动健身必备歌单", coverImgUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", playCount: 15680000, description: "节奏感超强的运动音乐，让健身更有动力", tag: "电子", creator: { nickname: "健身达人", avatarUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg" }, createTime: "2024-03-10", trackCount: 60 },
  { id: 4, name: "深夜失眠必备助眠曲", coverImgUrl: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg", playCount: 6750000, description: "轻柔舒缓的音乐，帮助你快速入眠", tag: "轻音乐", creator: { nickname: "助眠专家", avatarUrl: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg" }, createTime: "2024-01-25", trackCount: 35 },
  { id: 5, name: "华语流行新歌速递", coverImgUrl: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg", playCount: 23450000, description: "最新华语流行歌曲，第一时间掌握乐坛动态", tag: "流行", creator: { nickname: "新歌速递", avatarUrl: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg" }, createTime: "2024-04-01", trackCount: 100 },
  { id: 6, name: "欧美流行金曲精选", coverImgUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", playCount: 18900000, description: "Billboard热门歌曲，欧美流行音乐精选", tag: "欧美", creator: { nickname: "欧美音乐", avatarUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg" }, createTime: "2024-02-15", trackCount: 80 },
  { id: 7, name: "民谣小清新精选", coverImgUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg", playCount: 9870000, description: "清新自然的民谣音乐，带你感受诗和远方", tag: "民谣", creator: { nickname: "民谣爱好者", avatarUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg" }, createTime: "2024-03-05", trackCount: 55 },
  { id: 8, name: "摇滚不死经典合集", coverImgUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", playCount: 7650000, description: "摇滚经典歌曲，感受音乐的力量与激情", tag: "摇滚", creator: { nickname: "摇滚青年", avatarUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg" }, createTime: "2024-01-20", trackCount: 70 },
  { id: 9, name: "ACG动漫音乐精选", coverImgUrl: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg", playCount: 11230000, description: "经典动漫主题曲，二次元音乐爱好者必备", tag: "ACG", creator: { nickname: "二次元", avatarUrl: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg" }, createTime: "2024-03-15", trackCount: 65 },
  { id: 10, name: "怀旧金曲时光机", coverImgUrl: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg", playCount: 14560000, description: "80、90年代经典歌曲，带你回到过去", tag: "怀旧", creator: { nickname: "怀旧时光机", avatarUrl: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg" }, createTime: "2024-02-28", trackCount: 90 }
];

// MV数据
export const mvs = [
  { id: 1, name: "晴天", artistName: "周杰伦", cover: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", playCount: 5680000, area: "港台", type: "官方版", duration: "04:29" },
  { id: 2, name: "江南", artistName: "林俊杰", cover: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg", playCount: 3450000, area: "港台", type: "官方版", duration: "04:06" },
  { id: 3, name: "演员", artistName: "薛之谦", cover: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", playCount: 8920000, area: "内地", type: "官方版", duration: "04:21" },
  { id: 4, name: "光年之外", artistName: "邓紫棋", cover: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg", playCount: 6780000, area: "港台", type: "现场版", duration: "03:55" },
  { id: 5, name: "消愁", artistName: "毛不易", cover: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg", playCount: 4560000, area: "内地", type: "官方版", duration: "04:35" },
  { id: 6, name: "大鱼", artistName: "周深", cover: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", playCount: 7890000, area: "内地", type: "原声", duration: "05:14" },
  { id: 7, name: "告白气球", artistName: "周杰伦", cover: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", playCount: 9230000, area: "港台", type: "官方版", duration: "03:36" },
  { id: 8, name: "可惜没如果", artistName: "林俊杰", cover: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg", playCount: 5670000, area: "港台", type: "官方版", duration: "05:12" }
];

// 轮播图数据
export const banners = [
  { id: 1, imageUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg", title: "周杰伦新专辑发布" },
  { id: 2, imageUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg", title: "林俊杰演唱会门票开售" },
  { id: 3, imageUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg", title: "年度音乐盛典即将举行" },
  { id: 4, imageUrl: "https://p1.music.126.net/KKd1J1y6Xy8X6y8y6X6yA==/109951164866368835.jpg", title: "新歌速递：本周热门歌曲推荐" },
  { id: 5, imageUrl: "https://p1.music.126.net/8y6X6y8y6Xy8X6y8y6X6A==/109951165201065668.jpg", title: "经典老歌回顾专题" }
];

// 热榜数据
export const hotSongs = [
  { id: 1, name: "晴天", artists: [{ id: 1, name: "周杰伦" }], rank: 1 },
  { id: 2, name: "七里香", artists: [{ id: 1, name: "周杰伦" }], rank: 2 },
  { id: 3, name: "江南", artists: [{ id: 2, name: "林俊杰" }], rank: 3 },
  { id: 4, name: "演员", artists: [{ id: 3, name: "薛之谦" }], rank: 4 },
  { id: 5, name: "十年", artists: [{ id: 4, name: "陈奕迅" }], rank: 5 },
  { id: 6, name: "光年之外", artists: [{ id: 5, name: "邓紫棋" }], rank: 6 },
  { id: 7, name: "消愁", artists: [{ id: 8, name: "毛不易" }], rank: 7 },
  { id: 8, name: "大鱼", artists: [{ id: 9, name: "周深" }], rank: 8 },
  { id: 9, name: "烟火里的尘埃", artists: [{ id: 7, name: "华晨宇" }], rank: 9 },
  { id: 10, name: "像我这样的人", artists: [{ id: 8, name: "毛不易" }], rank: 10 }
];

export const hotArtists = [
  { id: 1, name: "周杰伦", rank: 1, songCount: 200, fans: "2.5亿" },
  { id: 2, name: "林俊杰", rank: 2, songCount: 180, fans: "1.8亿" },
  { id: 3, name: "薛之谦", rank: 3, songCount: 150, fans: "1.5亿" },
  { id: 4, name: "陈奕迅", rank: 4, songCount: 220, fans: "2.2亿" },
  { id: 5, name: "邓紫棋", rank: 5, songCount: 120, fans: "1.2亿" },
  { id: 6, name: "华晨宇", rank: 6, songCount: 100, fans: "1.0亿" },
  { id: 7, name: "毛不易", rank: 7, songCount: 80, fans: "8000万" },
  { id: 8, name: "周深", rank: 8, songCount: 90, fans: "9000万" },
  { id: 9, name: "张艺兴", rank: 9, songCount: 110, fans: "1.1亿" },
  { id: 10, name: "李荣浩", rank: 10, songCount: 130, fans: "1.3亿" }
];

// Mock API服务
const mockService = {
  // 获取轮播图
  getBanners() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ banners });
      }, 300);
    });
  },

  // 获取推荐歌单
  getPersonalized(limit = 10) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const result = playlists.slice(0, limit).map(item => ({
          id: item.id,
          name: item.name,
          picUrl: item.coverImgUrl,
          playCount: item.playCount,
          copywriter: item.description
        }));
        resolve({ result });
      }, 300);
    });
  },

  // 获取最新音乐
  getNewSongs() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const result = songs.slice(0, 10).map(item => ({
          id: item.id,
          name: item.name,
          picUrl: item.album.picUrl,
          song: {
            artists: item.artists
          }
        }));
        resolve({ result });
      }, 300);
    });
  },

  // 获取推荐MV
  getPersonalizedMV() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const result = mvs.slice(0, 4).map(item => ({
          id: item.id,
          name: item.name,
          picUrl: item.cover,
          artistName: item.artistName,
          playCount: item.playCount
        }));
        resolve({ result });
      }, 300);
    });
  },

  // 获取精品歌单
  getHighqualityPlaylist(cat = "全部", limit = 1) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = playlists;
        if (cat !== "全部") {
          filtered = playlists.filter(item => item.tag === cat);
        }
        const playlistsResult = filtered.slice(0, limit);
        resolve({ playlists: playlistsResult, total: filtered.length });
      }, 300);
    });
  },

  // 获取歌单列表
  getTopPlaylist(cat = "全部", limit = 10, offset = 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = playlists;
        if (cat !== "全部") {
          filtered = playlists.filter(item => item.tag === cat);
        }
        const playlistsResult = filtered.slice(offset, offset + limit);
        resolve({ playlists: playlistsResult, total: filtered.length });
      }, 300);
    });
  },

  // 获取歌曲详情
  getSongDetail(ids) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const result = songs.filter(item => ids.includes(item.id));
        resolve({ songs: result });
      }, 300);
    });
  },

  // 获取MV列表
  getMVList(area = "全部", type = "全部", order = "上升最快", limit = 8, offset = 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = mvs;
        if (area !== "全部") {
          filtered = filtered.filter(item => item.area === area);
        }
        if (type !== "全部") {
          filtered = filtered.filter(item => item.type === type);
        }
        
        if (order === "最热") {
          filtered.sort((a, b) => b.playCount - a.playCount);
        } else if (order === "最新") {
          filtered.reverse();
        }
        
        const result = filtered.slice(offset, offset + limit);
        resolve({ data: result, count: filtered.length });
      }, 300);
    });
  },

  // 获取歌曲URL
  getSongUrl(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const song = songs.find(item => item.id === id);
        if (song) {
          resolve({ data: [{ url: song.url }] });
        } else {
          resolve({ data: [{ url: null }] });
        }
      }, 300);
    });
  },

  // 获取歌单详情
  getPlaylistDetail(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const playlist = playlists.find(item => item.id === id);
        if (playlist) {
          const trackIds = songs.slice(0, 10).map(item => item.id);
          resolve({ 
            playlist: { 
              ...playlist, 
              tracks: songs.slice(0, 10),
              trackIds: trackIds.map(id => ({ id }))
            } 
          });
        } else {
          resolve({ playlist: null });
        }
      }, 300);
    });
  },

  // 获取MV详情
  getMVDetail(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mv = mvs.find(item => item.id === id);
        if (mv) {
          resolve({ 
            data: { 
              ...mv,
              brs: { 1080: "http://v1.music.126.net/test.mp4" },
              comments: [
                { 
                  user: { nickname: "音乐爱好者", avatarUrl: "https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg" },
                  content: "太好听了！",
                  time: "2024-04-15 12:30"
                },
                { 
                  user: { nickname: "听歌达人", avatarUrl: "https://p1.music.126.net/e8rQTQ0X6aH9fK0eIc4XqQ==/109951164866368835.jpg" },
                  content: "经典之作，百听不厌",
                  time: "2024-04-14 20:15"
                }
              ],
              hotComments: [
                { 
                  user: { nickname: "资深乐迷", avatarUrl: "https://p1.music.126.net/00Q6416vN4K8X6y8y6X6yA==/109951165201065668.jpg" },
                  content: "这是我最喜欢的一首歌",
                  time: "2024-04-13 18:45",
                  likedCount: 1256
                }
              ]
            } 
          });
        } else {
          resolve({ data: null });
        }
      }, 300);
    });
  },

  // 搜索歌曲
  searchSongs(keywords) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerKeywords = keywords.toLowerCase();
        const result = songs.filter(item => 
          item.name.toLowerCase().includes(lowerKeywords) || 
          item.artists.some(artist => artist.name.toLowerCase().includes(lowerKeywords))
        );
        resolve({ 
          result: { 
            songs: result,
            songCount: result.length
          } 
        });
      }, 300);
    });
  },

  // 搜索歌手
  searchArtists(keywords) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerKeywords = keywords.toLowerCase();
        const result = artists.filter(item => 
          item.name.toLowerCase().includes(lowerKeywords)
        );
        resolve({ 
          result: { 
            artists: result,
            artistCount: result.length
          } 
        });
      }, 300);
    });
  },

  // 搜索歌单
  searchPlaylists(keywords) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerKeywords = keywords.toLowerCase();
        const result = playlists.filter(item => 
          item.name.toLowerCase().includes(lowerKeywords) || 
          item.description.toLowerCase().includes(lowerKeywords)
        );
        resolve({ 
          result: { 
            playlists: result,
            playlistCount: result.length
          } 
        });
      }, 300);
    });
  },

  // 搜索MV
  searchMVs(keywords) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerKeywords = keywords.toLowerCase();
        const result = mvs.filter(item => 
          item.name.toLowerCase().includes(lowerKeywords) || 
          item.artistName.toLowerCase().includes(lowerKeywords)
        );
        resolve({ 
          result: { 
            mvs: result,
            mvCount: result.length
          } 
        });
      }, 300);
    });
  },

  // 获取热榜歌曲
  getHotSongs() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ hotSongs });
      }, 300);
    });
  },

  // 获取热榜歌手
  getHotArtists() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ hotArtists });
      }, 300);
    });
  }
};

export default mockService;
