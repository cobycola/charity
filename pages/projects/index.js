// pages/projects/index/index.js
const projectData = require('../../data/projectsData')
Page({
    data: {
      activeCategory: 0, 
      categories: [
        { id: 0, name: '全部项目' },
        { id: 1, name: '教学助学' },
        { id: 2, name: '医疗救助' },
        { id: 3, name: '乡村发展' },
        { id: 4, name: '环境保护' },
        { id: 5, name: '流浪动物' }
      ],
      projectList: [], // 初始化为空
      searchText: '' // 用于存储用户输入的搜索关键词
    },
  
    onLoad: function (options) {
      this.loadProjects(this.data.activeCategory);
    },
  
    // 加载和过滤项目数据
    loadProjects: function(categoryId) {
        // 获取当前搜索关键词
        const keyword = this.data.searchText.toLowerCase();
        let filteredList = projectData.allProjects.filter(item => {
        // 0 是全部项目，不过滤
        // 1. 根据分类ID过滤
        const categoryMatch = categoryId === 0 || item.category === categoryId;
        // 2. 搜索过滤逻辑
        const searchMatch = !keyword || // 如果关键词为空，则始终匹配
                            item.title.toLowerCase().includes(keyword) || // 匹配项目标题
                            (item.description && item.description.toLowerCase().includes(keyword)); 
                            // 匹配项目描述 (确保 description 存在)
        // 必须同时满足分类和搜索条件
        return categoryMatch && searchMatch;
      }).map(item => {
          return {
              id: item.id,
              title: item.title,
              description: item.description,
              imageUrl: item.listImageUrl || item.imageUrl, // 列表图片优先
              progress: item.progress,
              participants: item.participants
          };
      });
  
      this.setData({
        projectList: filteredList
      });
      console.log('setData 完成，项目数量:', filteredList.length); // 调试点 D
    },
    
    // 切换分类
    changeCategory: function(e) {
      const categoryId = e.currentTarget.dataset.id;
      this.setData({
        activeCategory: categoryId
      });
      this.loadProjects(categoryId);
    },
  

    /**
     * 跳转到项目详情页
     */
    goToProjectDetail: function(e) {
        const projectId = e.currentTarget.dataset.id;
        console.log('首页点击项目ID:', projectId); 
        const url = `/pages/project/index?id=${projectId}`;
        wx.navigateTo({
            url: url
        });
    },
    // 
    onSearchInput: function(e) {
        const newKeyword = e.detail.value.trim();
        
        this.setData({
            searchText: newKeyword
        }, () => {
            this.loadProjects(this.data.activeCategory);
        });
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
      // 页面初始化时加载全部项目
      this.loadProjects(this.data.activeCategory);
    }
  });