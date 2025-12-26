// /pages/project/index.js (项目详情页)

const projectData = require('../../data/projectsData'); 
const app = getApp();

Page({
    data: {
        projectDetail: null,
        projectId: null
    },

    onLoad: function (options) {
        let projectId = 0; 
        if (options.id) {
            projectId = parseInt(options.id); 
        }
        
        console.log('详情页接收到的项目 ID:', projectId);
        
        if (projectId && !isNaN(projectId)) {
            // onLoad 只负责记录 ID，不再直接调用 loadProjectDetail
            this.setData({ projectId });
        } else {
            console.error("URL中未传递有效项目ID。");
            wx.showToast({ title: '项目参数缺失', icon: 'error' });
            setTimeout(() => { wx.navigateBack(); }, 1500);
        }
    },

    onShow: function() {
        if (this.data.projectId) {
            console.log('onShow 触发，正在刷新数据...');
            this.loadProjectDetail(this.data.projectId);
        }
    },

    loadProjectDetail: function(id) {
        if (!projectData || !projectData.allProjects) {
            console.error('致命错误: projectData 文件加载失败。');
            return;
        }
        const detail = projectData.allProjects.find(item => item.id === id); 
        
        if (!detail) {
            console.error('查找失败：未找到匹配ID的项目:', id);
            return;
        }

        // 补全缺失结构防止报错
        if (!detail.organization || !detail.organization.name) {
            detail.organization = detail.organization || { name: '未知机构' };
        }

        // 更新页面数据
        this.setData({
            projectDetail: detail
        });

        wx.setNavigationBarTitle({
            title: detail.title 
        });
        
        console.log('✅ 数据已刷新，当前筹款金额:', detail.raised);
    },

    handleMonthlyDonate: function() {
        const projectId = this.data.projectId; 
        if (!projectId) return;
        wx.navigateTo({
            url: `/pages/donate/donate?id=${projectId}&type=monthly` 
        });
    },

    handleOnceDonate: function() {
        const projectId = this.data.projectId; 
        if (!projectId) return;
        wx.navigateTo({
            url: `/pages/donate/donate?id=${projectId}&type=once` 
        });
    },
});