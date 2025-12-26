// /pages/index/index.js

const app = getApp(); 

const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'
// ⚠️ 请确保路径正确，如果您的文件名为 projectsData.js
const projectData = require('../../data/projectsData')

Page({
    data: {
      // 首页推荐数据
      featuredProject: [],   // 对应全宽卡片 (id=1)
      gridProjects: [],      // 对应两列卡片 (id=2, 3)

      userInfo: {
          avatarUrl: defaultAvatarUrl,
          name: '未登录用户', 
          goodDeedsCount: 0, 
      },
      isLoggedIn: false // 登录状态
    },
    
    _loadUserData: function() {
        const globalData = app.globalData || {};

        if (globalData.isLoggedIn && globalData.userInfo) {
            this.setData({
                isLoggedIn: true,
                userInfo: {
                    avatarUrl: globalData.userInfo.avatarUrl,
                    name: globalData.userInfo.name,
                    // 假设 globalData.userInfo 中有 totalGoodDeeds 字段
                    goodDeedsCount: globalData.userInfo.totalGoodDeeds || 0, 
                },
            });
            console.log('首页：已同步全局用户数据。');
        } else {
            // 如果未登录，显示默认占位数据
            this.setData({
                isLoggedIn: false,
                userInfo: {
                    avatarUrl: defaultAvatarUrl,
                    name: '点击登录/注册', 
                    goodDeedsCount: 0, 
                },
            });
            console.log('首页：用户处于未登录状态，显示占位符。');
        }
    },
    
    /**
     * 加载首页项目推荐数据
     */
    loadIndexData: function() {
      const featuredList = projectData.allProjects.filter(p => p.isFeatured);
      
      // 首页全宽卡片 (取 id=1)
      const swiperList = featuredList.filter(p => p.id === 1 || p.id === 2 || p.id === 3);
      
      // 首页两列卡片 (取 id=2 和 id=3)
      const gridList = featuredList.filter(p => p.id === 4 || p.id === 5);
  
      this.setData({
        featuredProject: swiperList,
        gridProjects: gridList
      });
      console.log('首页项目数据加载完成');
    },

    onLoad: function (options) {

      this._loadUserData(); // 优先加载用户数据
      this.loadIndexData();
    },
    
    onShow: function() {
        // 确保从其他页面返回时，用户状态是最新
        this._loadUserData(); 
    },

    handleProjectTap: function(e) {
        const projectId = e.currentTarget.dataset.id;
        
        console.log('首页点击项目ID:', projectId); 

        if (!projectId) {
            console.error("无法获取项目ID，跳转失败。");
            wx.showToast({ title: '项目参数错误', icon: 'error' });
            return;
        }

        const url = `/pages/project/index?id=${projectId}`;

        wx.navigateTo({
            url: url
        });
    },

    /**
     * 解决全宽卡片上按钮点击的事件穿透问题
     */
    goToProjectDetailAndDonate: function(e) {
        e.stopPropagation(); // 阻止事件冒泡
        this.handleProjectTap(e);
    },
    
    /**
     * 所有项目卡片的点击事件（跳转到项目详情页）
     */
    goToProjectDetail: function(e) {
        this.handleProjectTap(e);
    },
    
    goToDonatePage: function() {
        wx.navigateTo({ url:'/pages/donate/donate' });
    },
    
    goToVolunteerPage: function() {
        wx.navigateTo({ url: '/pages/volunteer/volunteer' });
    },
    
    goToMyRecords: function() {
        // 假设足迹页面在 TabBar 中
        wx.switchTab({ url: '/pages/my/my' }); 
    },
    
    goToTransparency: function() {
        wx.navigateTo({ url: '/pages/transparency/transparency' });
    }
});