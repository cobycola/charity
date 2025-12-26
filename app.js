// app.js
const myData = require('./data/myData');

App({
  onLaunch: function () {
    // 模拟检查登录状态，并加载数据
    this.mockLogin();
  },

  globalData: {
    isLoggedIn: false,
    userInfo: null // 初始时用户数据为空
  },

  // 🚨 模拟登录函数
  mockLogin: function() {
      // 模拟登录成功，将示例数据存入全局状态
      this.globalData.isLoggedIn = true;
      this.globalData.userInfo = myData.EXAMPLE_USER;
      
      console.log('App: 模拟登录成功，示例数据已加载到 globalData。');
  }
})