// /data/projectData.js

const allProjects = [
    // 首页推荐项目 1 (对应首页的全宽卡片)
    { 
        id: 1, 
        title: '山区儿童温暖过冬计划', 
        description: '为黑龙江地区的经济困难家庭儿童提供冬季衣物和取暖设备。', 
        imageUrl: '/images/projects/top.jpg', // 首页图片
        progress: 75, 
        raised: 12000, 
        target: 16000, 
        participants: 500,
        category: 1, // 教学助学
        isFeatured: true, // 首页推荐
        organization: {
            name: '阳光公益基金会' 
        }
    },
    // 首页推荐项目 2 (对应首页的两列卡片-流浪动物)
    { 
        id: 2, 
        title: '城市流浪动物救助', 
        description: '救助受伤城市流浪动物；协助城市流浪动物找到它们的家；帮助城市流浪动物进行绝育和疫苗注射；', 
        imageUrl: '/images/projects/cat.jpg', 
        progress: 50, 
        raised: 5000, 
        target: 10000, 
        participants: 320, 
        category: 5, // 流浪动物
        isFeatured: true,
        organization: {
            name: '阳光公益基金会'
        }
    },
    // 首页推荐项目 3 (对应首页的两列卡片-捐赠书籍)
    { 
        id: 3, 
        title: '为乡村学校捐赠书籍', 
        description: '为川藏经济困难山区小学翻新图书馆并捐赠新旧书籍，助力贫困山区儿童茁壮成长。', 
        imageUrl: '/images/projects/book.jpg', 
        progress: 88, 
        raised: 22000, 
        target: 25000, 
        participants: 880, 
        category: 1, // 教学助学
        isFeatured: true,
        organization: {
            name: '阳光公益基金会'
        }
    },
    // 更多项目 (只在项目列表页显示)
    { 
        id: 4, 
        title: '白血病儿童医疗基金', 
        description: '为家庭经济困难的白血病儿童提供治疗费用资助；开展系列患儿陪伴关怀活动，丰富患儿住院生活，改善治疗情绪； 联合心理咨询师为患儿及照顾者提供心理辅导，改善心理健康问题，预防因治疗而产生心理创伤。', 
        imageUrl: '/images/projects/diaease.jpg', 
        progress: 30, 
        raised: 15000, 
        target: 50000, 
        participants: 150, 
        category: 2,
        isFeatured:true,
        organization: {
            name: '碧心公益服务中心'
        }
    },
    { 
        id: 5, 
        title: '河流清理与水质保护', 
        description: '组织志愿者对城市周边河流进行定期的水质监测和垃圾清理。', 
        imageUrl: '/images/projects/environment.jpg', 
        progress: 65, 
        raised: 6500, 
        target: 10000, 
        participants: 400, 
        category: 4,
        isFeatured:true,
        organization: {
            name: '碧心公益服务中心'
        }
    }
];

// 导出数据
module.exports = {
    allProjects: allProjects
};