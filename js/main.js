// 模拟视频数据
const videoData = [
    {
        id: 1,
        title: "【4K】绝美风景合集，治愈你的心灵 | 大自然的鬼斧神工",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20nature%20landscape%20mountains%20sunset&image_size=landscape_16_9",
        duration: "12:34",
        author: "自然探索者",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20avatar%20man%20outdoor%20adventure&image_size=square",
        views: "128.5万",
        publishTime: "3天前",
        category: "生活"
    },
    {
        id: 2,
        title: "【游戏实况】新游戏首发试玩！这游戏太上头了",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gaming%20action%20fantasy%20battle%20scene&image_size=landscape_16_9",
        duration: "25:18",
        author: "游戏达人小王",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20anime%20gamer%20boy%20headphones&image_size=square",
        views: "85.2万",
        publishTime: "1天前",
        category: "游戏"
    },
    {
        id: 3,
        title: "【翻唱】周杰伦经典歌曲串烧，青春回忆杀！",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20concert%20stage%20singer%20performing&image_size=landscape_16_9",
        duration: "08:45",
        author: "音乐人阿杰",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20musician%20guy%20guitar&image_size=square",
        views: "256.8万",
        publishTime: "5天前",
        category: "音乐"
    },
    {
        id: 4,
        title: "【科普】人工智能是如何工作的？5分钟带你了解AI原理",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artificial%20intelligence%20technology%20digital%20brain&image_size=landscape_16_9",
        duration: "05:23",
        author: "科技之光",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20scientist%20tech%20guy&image_size=square",
        views: "67.3万",
        publishTime: "2天前",
        category: "科技"
    },
    {
        id: 5,
        title: "【美食探店】隐藏在巷子里的百年老店，味道绝了！",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20chinese%20food%20restaurant%20feast&image_size=landscape_16_9",
        duration: "15:30",
        author: "吃货小分队",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20chef%20food%20lover&image_size=square",
        views: "198.6万",
        publishTime: "4天前",
        category: "美食"
    },
    {
        id: 6,
        title: "【舞蹈教学】超火热门舞蹈分解教学，包教包会！",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dance%20studio%20dancers%20performance&image_size=landscape_16_9",
        duration: "20:15",
        author: "舞蹈工作室",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20dancer%20girl&image_size=square",
        views: "145.9万",
        publishTime: "1周前",
        category: "舞蹈"
    },
    {
        id: 7,
        title: "【萌宠日常】我家猫咪的一天，太可爱了！",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20playing%20home%20cozy&image_size=landscape_16_9",
        duration: "06:42",
        author: "铲屎官小李",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20cat&image_size=square",
        views: "312.7万",
        publishTime: "2天前",
        category: "动物圈"
    },
    {
        id: 8,
        title: "【动画解析】深度解读这部神作，你真的看懂了吗？",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20movie%20cinematic%20scene&image_size=landscape_16_9",
        duration: "18:56",
        author: "动画解说",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20character%20creative&image_size=square",
        views: "78.4万",
        publishTime: "3天前",
        category: "动画"
    },
    {
        id: 9,
        title: "【vlog】日本东京之旅，带你感受异国风情",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tokyo%20japan%20city%20travel%20vibrant&image_size=landscape_16_9",
        duration: "22:10",
        author: "旅行者小明",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20traveler%20backpacker&image_size=square",
        views: "56.2万",
        publishTime: "6天前",
        category: "生活"
    },
    {
        id: 10,
        title: "【编程教程】从零开始学Python，小白也能学会",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=programming%20code%20computer%20tech&image_size=landscape_16_9",
        duration: "45:30",
        author: "码农老张",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20programmer%20developer&image_size=square",
        views: "134.8万",
        publishTime: "1周前",
        category: "科技"
    },
    {
        id: 11,
        title: "【开箱视频】最新款手机开箱，体验感拉满！",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20unboxing%20tech%20gadget&image_size=landscape_16_9",
        duration: "11:25",
        author: "数码评测",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20tech%20reviewer&image_size=square",
        views: "267.5万",
        publishTime: "1天前",
        category: "科技"
    },
    {
        id: 12,
        title: "【健身教学】在家也能练出好身材，新手友好",
        cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fitness%20workout%20exercise%20home&image_size=landscape_16_9",
        duration: "30:00",
        author: "健身教练阿伟",
        authorAvatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20fitness%20instructor&image_size=square",
        views: "89.3万",
        publishTime: "4天前",
        category: "生活"
    }
];

// 排行榜数据
const rankData = {
    daily: [
        {
            id: 1,
            title: "【年度最佳】这部动画为什么能火遍全网？深度解析幕后故事",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20movie%20epic%20scene&image_size=landscape_16_9",
            duration: "25:43",
            author: "动画大师",
            views: "523.8万"
        },
        {
            id: 2,
            title: "【游戏首发】2024最期待的游戏终于来了！实机演示",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20game%20epic%20battle&image_size=landscape_16_9",
            duration: "32:15",
            author: "游戏解说员",
            views: "456.2万"
        },
        {
            id: 3,
            title: "【音乐榜】2024年最火的10首歌，你听过几首？",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20concert%20lights%20crowd&image_size=landscape_16_9",
            duration: "18:30",
            author: "音乐频道",
            views: "389.5万"
        },
        {
            id: 4,
            title: "【科技前沿】AI大爆发，普通人如何抓住这次机遇？",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artificial%20intelligence%20future%20tech&image_size=landscape_16_9",
            duration: "15:42",
            author: "科技博主",
            views: "298.7万"
        },
        {
            id: 5,
            title: "【美食探店】中国最好吃的10座城市，你去过几个？",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20food%20variety%20delicious&image_size=landscape_16_9",
            duration: "22:18",
            author: "美食旅行家",
            views: "267.3万"
        },
        {
            id: 6,
            title: "【萌宠合集】猫咪的100种可爱瞬间，治愈你的不开心",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cats%20playing%20funny&image_size=landscape_16_9",
            duration: "12:05",
            author: "萌宠乐园",
            views: "234.9万"
        },
        {
            id: 7,
            title: "【健身干货】30天减脂计划，从入门到精通",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fitness%20transformation%20workout&image_size=landscape_16_9",
            duration: "28:33",
            author: "健身达人",
            views: "198.6万"
        },
        {
            id: 8,
            title: "【vlog】日本留学的一天，带你看看真实的留学生活",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japan%20school%20student%20life&image_size=landscape_16_9",
            duration: "16:45",
            author: "留学生小王",
            views: "176.2万"
        },
        {
            id: 9,
            title: "【数码测评】万元手机值得买吗？全方位对比评测",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20comparison%20tech&image_size=landscape_16_9",
            duration: "20:12",
            author: "数码测评师",
            views: "156.8万"
        },
        {
            id: 10,
            title: "【舞蹈教学】全网最火的舞蹈教程，简单易学",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dance%20tutorial%20popular&image_size=landscape_16_9",
            duration: "14:30",
            author: "舞蹈老师",
            views: "134.5万"
        }
    ],
    weekly: [
        {
            id: 11,
            title: "【神作推荐】这10部动画你绝对不能错过！",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20masterpiece%20collection&image_size=landscape_16_9",
            duration: "35:20",
            author: "动画推荐官",
            views: "856.3万"
        },
        {
            id: 12,
            title: "【年度游戏盘点】2024年必玩的10款大作",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20games%20collection%202024&image_size=landscape_16_9",
            duration: "40:15",
            author: "游戏频道",
            views: "723.5万"
        },
        {
            id: 13,
            title: "【音乐精选】本周最火的15首歌，单曲循环走起",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20playlist%20headphones&image_size=landscape_16_9",
            duration: "25:40",
            author: "音乐榜单",
            views: "645.8万"
        },
        {
            id: 14,
            title: "【科技趋势】2024年最值得关注的10大科技趋势",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=technology%20trends%20future&image_size=landscape_16_9",
            duration: "22:30",
            author: "科技分析师",
            views: "567.2万"
        },
        {
            id: 15,
            title: "【美食纪录片】中国美食的故事，每一道都是传承",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20cuisine%20traditional&image_size=landscape_16_9",
            duration: "45:18",
            author: "美食纪录片",
            views: "498.6万"
        },
        {
            id: 16,
            title: "【萌宠日常】我家狗狗的搞笑日常合集",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20dog%20funny%20playing&image_size=landscape_16_9",
            duration: "10:25",
            author: "狗狗爱好者",
            views: "432.9万"
        },
        {
            id: 17,
            title: "【健身挑战】30天增肌挑战，效果惊人！",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bodybuilding%20transformation&image_size=landscape_16_9",
            duration: "32:45",
            author: "健身教练",
            views: "378.4万"
        },
        {
            id: 18,
            title: "【旅行vlog】欧洲10国之旅，最美风景在路上",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=europe%20travel%20landscape&image_size=landscape_16_9",
            duration: "28:50",
            author: "环球旅行者",
            views: "325.6万"
        },
        {
            id: 19,
            title: "【编程入门】零基础学编程，从这里开始",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coding%20learning%20beginner&image_size=landscape_16_9",
            duration: "60:00",
            author: "编程教育",
            views: "289.3万"
        },
        {
            id: 20,
            title: "【舞蹈精选】本周最火的舞蹈合集，一次看个够",
            cover: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dance%20compilation%20popular&image_size=landscape_16_9",
            duration: "18:20",
            author: "舞蹈精选",
            views: "256.7万"
        }
    ]
};

// 工具函数：打乱数组
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 生成视频卡片HTML
function createVideoCard(video) {
    return `
        <div class="video-card" data-video-id="${video.id}">
            <div class="video-cover">
                <img src="${video.cover}" alt="${video.title}">
                <span class="video-duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <div class="video-author">
                    <img src="${video.authorAvatar}" alt="${video.author}" class="author-avatar">
                    <span class="author-name">${video.author}</span>
                </div>
                <div class="video-stats">
                    <span><i class="fas fa-play"></i> ${video.views}</span>
                    <span><i class="fas fa-clock"></i> ${video.publishTime}</span>
                </div>
            </div>
        </div>
    `;
}

// 生成排行榜项HTML
function createRankItem(item, index) {
    return `
        <div class="rank-item" data-video-id="${item.id}">
            <span class="rank-number">${index + 1}</span>
            <div class="rank-thumb">
                <img src="${item.cover}" alt="${item.title}">
                <span class="rank-duration">${item.duration}</span>
            </div>
            <div class="rank-content">
                <h4 class="rank-title">${item.title}</h4>
                <div class="rank-meta">
                    <span class="rank-views"><i class="fas fa-play"></i> ${item.views}</span>
                    <span class="rank-author">${item.author}</span>
                </div>
            </div>
        </div>
    `;
}

// 渲染视频网格
function renderVideoGrid(videos) {
    const videoGrid = document.getElementById('videoGrid');
    if (!videoGrid) return;
    
    videoGrid.innerHTML = videos.map(video => createVideoCard(video)).join('');
    
    // 添加点击事件
    const cards = videoGrid.querySelectorAll('.video-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const videoId = card.dataset.videoId;
            console.log('点击视频:', videoId);
        });
    });
}

// 渲染排行榜
function renderRankList(items) {
    const rankList = document.getElementById('rankList');
    if (!rankList) return;
    
    // 只显示前10个
    const top10 = items.slice(0, 10);
    rankList.innerHTML = top10.map((item, index) => createRankItem(item, index)).join('');
    
    // 添加点击事件
    const itemsList = rankList.querySelectorAll('.rank-item');
    itemsList.forEach(item => {
        item.addEventListener('click', () => {
            const videoId = item.dataset.videoId;
            console.log('点击排行视频:', videoId);
        });
    });
}

// 轮播图功能
class Carousel {
    constructor() {
        this.slides = document.querySelectorAll('.carousel-slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.querySelector('.carousel-btn.prev');
        this.nextBtn = document.querySelector('.carousel-btn.next');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        this.init();
    }
    
    init() {
        if (this.slides.length === 0) return;
        
        // 绑定指示器点击事件
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetAutoPlay();
            });
        });
        
        // 绑定前后按钮
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.prevSlide();
                this.resetAutoPlay();
            });
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.nextSlide();
                this.resetAutoPlay();
            });
        }
        
        // 开始自动播放
        this.startAutoPlay();
        
        // 鼠标悬停时暂停自动播放
        const container = document.querySelector('.carousel-container');
        if (container) {
            container.addEventListener('mouseenter', () => {
                this.stopAutoPlay();
            });
            container.addEventListener('mouseleave', () => {
                this.startAutoPlay();
            });
        }
    }
    
    goToSlide(index) {
        // 移除当前活动状态
        this.slides[this.currentIndex].classList.remove('active');
        this.indicators[this.currentIndex].classList.remove('active');
        
        // 更新索引
        this.currentIndex = index;
        
        // 添加新的活动状态
        this.slides[this.currentIndex].classList.add('active');
        this.indicators[this.currentIndex].classList.add('active');
    }
    
    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }
    
    startAutoPlay() {
        if (this.autoPlayInterval) return;
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 3000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// 分区导航滚动功能
class CategoryScroll {
    constructor() {
        this.container = document.querySelector('.category-list');
        this.prevBtn = document.querySelector('.category-arrow.prev');
        this.nextBtn = document.querySelector('.category-arrow.next');
        this.scrollContainer = document.querySelector('.category-scroll');
        this.scrollAmount = 200;
        this.init();
    }
    
    init() {
        if (!this.container || !this.scrollContainer) return;
        
        // 绑定按钮事件
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.scrollLeft();
            });
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.scrollRight();
            });
        }
        
        // 触摸滑动支持
        let startX = 0;
        let scrollLeft = 0;
        
        this.scrollContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX;
            scrollLeft = this.scrollContainer.scrollLeft;
        });
        
        this.scrollContainer.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX;
            const walk = (startX - x);
            this.scrollContainer.scrollLeft = scrollLeft + walk;
        });
    }
    
    scrollLeft() {
        this.scrollContainer.scrollBy({
            left: -this.scrollAmount,
            behavior: 'smooth'
        });
    }
    
    scrollRight() {
        this.scrollContainer.scrollBy({
            left: this.scrollAmount,
            behavior: 'smooth'
        });
    }
}

// 热门推荐"换一换"功能
class RecommendRefresh {
    constructor() {
        this.refreshBtn = document.getElementById('refreshBtn');
        this.init();
    }
    
    init() {
        if (!this.refreshBtn) return;
        
        this.refreshBtn.addEventListener('click', () => {
            this.refreshVideos();
        });
    }
    
    refreshVideos() {
        // 添加旋转动画
        this.refreshBtn.classList.add('rotating');
        
        // 打乱数据并重新渲染
        const shuffledVideos = shuffleArray(videoData);
        
        // 模拟加载延迟
        setTimeout(() => {
            renderVideoGrid(shuffledVideos.slice(0, 8));
            this.refreshBtn.classList.remove('rotating');
        }, 300);
    }
}

// 排行榜Tab切换功能
class RankTabs {
    constructor() {
        this.tabs = document.querySelectorAll('.rank-tab');
        this.currentType = 'daily';
        this.init();
    }
    
    init() {
        if (this.tabs.length === 0) return;
        
        this.tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const type = tab.dataset.type;
                if (type === this.currentType) return;
                
                this.switchTab(type);
            });
        });
    }
    
    switchTab(type) {
        // 更新Tab状态
        this.tabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.type === type) {
                tab.classList.add('active');
            }
        });
        
        // 更新数据
        this.currentType = type;
        renderRankList(rankData[type]);
    }
}

// 搜索功能
class SearchBox {
    constructor() {
        this.searchInput = document.querySelector('.search-input');
        this.searchBtn = document.querySelector('.search-btn');
        this.init();
    }
    
    init() {
        if (!this.searchInput) return;
        
        // 回车搜索
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.doSearch();
            }
        });
        
        // 点击搜索按钮
        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => {
                this.doSearch();
            });
        }
    }
    
    doSearch() {
        const keyword = this.searchInput.value.trim();
        if (keyword) {
            console.log('搜索关键词:', keyword);
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 渲染初始数据
    renderVideoGrid(videoData.slice(0, 8));
    renderRankList(rankData.daily);
    
    // 初始化各模块
    new Carousel();
    new CategoryScroll();
    new RecommendRefresh();
    new RankTabs();
    new SearchBox();
    
    console.log('yybilibili 页面加载完成！');
});
