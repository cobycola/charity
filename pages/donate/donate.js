// 1. 引入数据源
const projectData = require('../../data/projectsData'); 

Page({
    data: {
      projectId: null,
      projectName: '【项目名称加载中】',
      targetAmount: '?',
      raisedAmount: '?',
  
      presetAmounts: [10, 20, 50, 100, 200, 500],
      selectedAmount: 10, // 默认选中第一个
      customAmount: '',
      finalAmount: "10.00", // 默认显示 10.00
  
      isPublic: true,
      isAnonymous: false,
    },
  
    onLoad: function (options) {
      // 这里的 id 通常是字符串，需要转成数字以匹配数据文件里的 id 类型
      const projectId = parseInt(options.id);
      if (projectId) {
        this.setData({
          projectId: projectId
        });
        this.loadProjectDetails(projectId); 
      }
    },
    
    // 2. 完成数据加载逻辑
    loadProjectDetails: function(id) {
      if (!projectData || !projectData.allProjects) {
        console.error('数据源未加载');
        return;
      }

      // 在数组中查找匹配的对象
      const detail = projectData.allProjects.find(item => item.id === id);

      if (detail) {
        // 将查找到的数据映射到页面 data 中
        this.setData({
          projectName: detail.title,
          targetAmount: detail.target,
          raisedAmount: detail.raised
        });
        
        // 动态设置页面标题
        wx.setNavigationBarTitle({
          title: `捐赠 - ${detail.title}`
        });
      } else {
        wx.showToast({ title: '未找到项目信息', icon: 'none' });
      }
    },
  
    selectAmount: function(e) {
      const amount = e.currentTarget.dataset.amount;
      this.setData({
        selectedAmount: amount,
        customAmount: '', 
      });
      this.updateFinalAmount();
    },
  
    inputCustomAmount: function(e) {
      let value = e.detail.value.replace(/[^\d.]/g, ''); 
      if (value.indexOf('.') > -1 && value.split('.')[1].length > 2) {
        value = value.substring(0, value.indexOf('.') + 3);
      }
      this.setData({
        customAmount: value,
        selectedAmount: 0,
      });
      this.updateFinalAmount();
    },
    
    focusCustomAmount: function() {
        this.setData({ selectedAmount: 0 });
        this.updateFinalAmount();
    },
  
    updateFinalAmount: function() {
      let final = this.data.selectedAmount;
      if (this.data.customAmount) {
        final = parseFloat(this.data.customAmount) || 0;
      }
      final = Math.max(0, final);
      this.setData({
        finalAmount: final.toFixed(2)
      });
    },
  
    togglePublic: function(e) {
      const isPublic = e.detail.value;
      this.setData({
        isPublic: isPublic,
        isAnonymous: isPublic ? false : this.data.isAnonymous
      });
    },
  
    toggleAnonymous: function(e) {
      const isAnonymous = e.detail.value;
      this.setData({
        isAnonymous: isAnonymous,
        isPublic: isAnonymous ? false : this.data.isPublic
      });
    },
  
    startPayment: function() {
        const amount = parseFloat(this.data.finalAmount);
        if (amount < 1) {
            wx.showToast({ title: '捐赠金额最低1元', icon: 'none' });
            return;
        }
        
        wx.showLoading({ title: '准备支付...' });
        
        // 模拟网络请求和支付过程
        setTimeout(() => {
            wx.hideLoading();
    
            // --- 核心逻辑：修改内存中的数据源 ---
            const projectId = this.data.projectId;
            // 在 allProjects 数组中找到当前项目的索引
            const projectIndex = projectData.allProjects.findIndex(item => item.id === projectId);
            
            if (projectIndex !== -1) {
                // 1. 增加已筹金额
                projectData.allProjects[projectIndex].raised += amount;
                
                // 2. 增加参与人数
                projectData.allProjects[projectIndex].participants += 1;
                
                // 3. 重新计算进度 (百分比)
                const target = projectData.allProjects[projectIndex].target;
                const currentRaised = projectData.allProjects[projectIndex].raised;
                projectData.allProjects[projectIndex].progress = Math.min(100, Math.floor((currentRaised / target) * 100));
    
                console.log('Demo数据已更新:', projectData.allProjects[projectIndex]);
            }
    
            wx.showModal({
                title: '捐赠成功',
                content: `感谢您为“${this.data.projectName}”捐赠了 ${this.data.finalAmount} 元`,
                showCancel: false,
                success: (res) => {
                    wx.navigateBack({
                        delta: 1 // 返回详情页，详情页会自动刷新展示更新后的内存数据
                    });
                }
            });
        }, 1500);
    }
});