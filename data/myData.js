// /data/myData.js (模拟用户数据模型 - 仅用于演示)

const EXAMPLE_USER = {
    // 核心身份信息
    id: 'user_A001', 
    name: '演示用户-01',
    avatarUrl: '/images/my/default_avatar.png',
    
    // 统计数据 (用于我的页面顶部卡片)
    goodDeedsCount: 5,              // 累计做好事次数
    totalDonationAmount: 520.50,     // 累计捐款总额
    
    // 个人简介/座右铭
    motto: '用心点亮爱，让世界更美好',
    
    // 模拟 token，用于后续集成登录功能
    loginToken: 'mock_token_abcdef123456', 

    // 参与项目进展的记录
    participatedProjects: [
        { id: 1, title: '山区儿童温暖过冬计划', progress: 75, status: '即将完成', color: '#F7B500' ,imageUrl: '/images/projects/top.jpg' },
        { id: 4, title: '白血病儿童医疗基金', progress: 30, status: '筹款中', color: '#4CAF50'  ,imageUrl: '/images/projects/diaease.jpg'},
        { id: 3, title: '为乡村学校捐赠书籍', progress: 95, status: '已结束', color: '#2782D7' ,imageUrl: '/images/projects/book.jpg' }
    ],

    // 捐款记录详情 (用于我的捐款页面)
    donationRecords: [
        { id: 501, projectId: 1, projectName: '山区儿童温暖过冬计划', amount: 25.00, date: '2025-05-15', status: '已到账'},
        { id: 502, projectId: 102, projectName: '大病儿童医疗基金', amount: 50.00, date: '2025-04-20', status: '已到账' },
        { id: 503, projectId: 3, projectName: '为乡村学校捐赠书籍', amount: 10.00, date: '2025-03-01', status: '已到账' }
    ],
};

module.exports = {
    EXAMPLE_USER: EXAMPLE_USER
};