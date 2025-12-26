// pages/my/index/index.js

const app = getApp();

Page({
    data: {
        isLoggedIn: false,
        userInfo: null,
        participatedProjects: [],
        myNavItems: [
            { id: 1, name: '我的捐款',  url: '/pages/my/donations/index' },
            { id: 2, name: '我的月捐',  url: '/pages/my/monthly/index' },
            { id: 3, name: '我的服务',  url: '/pages/my/services/index' },
            { id: 4, name: '我的证书',  url: '/pages/my/certificates/index' }
        ],
    },

    /**
     * 核心函数：从全局状态安全地获取用户数据
     */
    _loadUserData: function() {
        const globalData = app.globalData || {};
        
        if (globalData.isLoggedIn && globalData.userInfo) {
            this.setData({
                isLoggedIn: true,
                userInfo: globalData.userInfo,
                participatedProjects: globalData.userInfo.participatedProjects || []
            });
            console.log('我的页面：已同步示例用户数据。');
        } else {
            // 如果未登录或数据为空，显示默认状态
            this.setData({
                isLoggedIn: false,
                userInfo: null,
                participatedProjects: []
            });
            console.log('我的页面：用户处于未登录状态。');
        }
    },

    onLoad: function (options) {
        this._loadUserData();
    },
    
    onShow: function() {
        this._loadUserData(); // 确保数据最新
    },

    // 模拟登录/未登录状态切换 (方便测试)
    handleLoginToggle: function() {
        if (this.data.isLoggedIn) {
            // 模拟退出登录
            app.globalData.isLoggedIn = false;
            app.globalData.userInfo = null;
        } else {
            // 模拟登录
            app.mockLogin();
        }
        this._loadUserData(); // 刷新页面数据
    },
    goToProjectDetail: function(e) {
        // e.currentTarget 指向绑定了 bindtap 的那个 view (即 project-progress-item)
        const id = e.currentTarget.dataset.id;
        
        if (id) {
            wx.navigateTo({
                // 跳转到详情页路径，并带上 id 参数
                url: `/pages/project/index?id=${id}`,
                success: () => {
                    console.log('成功跳转到项目:', id);
                },
                fail: (err) => {
                    console.error('跳转失败:', err);
                    wx.showToast({ title: '页面跳转失败', icon: 'none' });
                }
            });
        } else {
            console.warn('未获取到项目ID');
        }
    },
    // ... 其他函数保持不变 ...
    goToMyDonations: function() {
        if (this.data.isLoggedIn) {
            wx.navigateTo({ url: '/pages/my/donations/index' });
        } else {
            wx.showToast({ title: '请先登录', icon: 'none' });
        }
    },
    // ... 其他跳转函数也应添加登录检查 ...
});