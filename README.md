# 微信小程序基础框架

一个可复用的微信小程序基础框架，为快速开发多个小程序提供统一的代码结构和工具库。

## 📁 项目结构

```
weapp-framework/
├── app.js                    # 小程序入口文件
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── sitemap.json              # 站点地图
├── pages/                    # 页面目录
│   ├── index/                # 首页
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   └── logs/                 # 日志页
│       ├── logs.js
│       ├── logs.json
│       ├── logs.wxml
│       └── logs.wxss
├── components/               # 组件目录
│   ├── button/               # 按钮组件
│   ├── modal/                # 模态框组件
│   └── loading/              # 加载组件
├── utils/                    # 工具函数
│   ├── request.js            # 网络请求封装
│   ├── util.js               # 常用工具函数
│   └── storage.js            # 本地存储封装
├── config/                   # 配置文件
│   ├── api.js                # API接口配置
│   └── constants.js          # 常量定义
└── README.md                 # 项目说明
```

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/yourusername/weapp-framework.git
cd weapp-framework
```

### 2. 导入微信开发者工具

- 打开微信开发者工具
- 选择「导入项目」
- 选择项目文件夹
- 填写 AppID（如果没有可申请测试号）

### 3. 修改配置

在 `config/api.js` 中修改 API 地址：

```javascript
const ENV = {
  DEV: 'https://your-dev-api.com',
  TEST: 'https://your-test-api.com',
  PROD: 'https://your-prod-api.com'
};
```

## 📦 功能特性

### ✅ 已完成

- [x] **全局状态管理** - App.js 中管理全局数据
- [x] **网络请求封装** - 统一处理请求/响应拦截、错误处理
- [x] **本地存储封装** - 同步/异步存储操作
- [x] **常用工具函数** - 日期格式化、节流防抖、深拷贝等
- [x] **通用组件**
  - [x] Button - 支持多种类型和状态
  - [x] Modal - 模态弹窗
  - [x] Loading - 加载动画
- [x] **配置文件管理** - API地址、常量集中管理

## 🔧 使用说明

### 网络请求

```javascript
const { get, post } = require('../../utils/request');

// GET 请求
get('/api/user/info', { id: 1 }).then(data => {
  console.log(data);
});

// POST 请求
post('/api/user/login', { 
  username: 'admin',
  password: '123456'
});
```

### 本地存储

```javascript
const storage = require('../../utils/storage');

// 同步存储
storage.setSync('key', 'value');
const value = storage.getSync('key');

// 异步存储
await storage.set('key', 'value');
const value = await storage.get('key');

// 用户信息
storage.setUserInfo({ name: '张三' });
const userInfo = storage.getUserInfo();
```

### 工具函数

```javascript
const util = require('../../utils/util');

// 日期格式化
util.formatDate(new Date(), 'yyyy-MM-dd hh:mm:ss');

// 相对时间
util.formatRelativeTime(Date.now() - 3600000); // "1小时前"

// 节流/防抖
const throttledFunc = util.throttle(() => {}, 500);
const debouncedFunc = util.debounce(() => {}, 500);
```

### 通用组件

#### Button 按钮

```xml
<custom-button 
  type="primary" 
  size="medium"
  text="提交"
  bind:tap="onSubmit"
/>
```

#### Modal 模态框

```xml
<custom-modal 
  visible="{{showModal}}"
  title="提示"
  content="确定要删除吗？"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
/>
```

#### Loading 加载

```xml
<custom-loading 
  visible="{{loading}}"
  text="加载中..."
/>
```

## 📝 开发规范

1. **页面文件命名**：统一使用小写字母，单词间用 `-` 连接
2. **组件引用**：在页面 json 中配置 usingComponents
3. **请求处理**：统一使用 utils/request.js 中的方法
4. **数据存储**：敏感数据使用 storage.js 封装的方法

## 🎯 后续优化方向

- [ ] 增加登录页面模板
- [ ] 增加列表页模板（支持下拉刷新、上拉加载）
- [ ] 增加详情页模板
- [ ] 增加表单页模板（表单验证）
- [ ] 增加骨架屏组件
- [ ] 增加图表组件（echarts-for-weixin）
- [ ] 增加地图组件封装
- [ ] 增加扫码功能封装
- [ ] 增加分享功能封装
- [ ] 增加订阅消息封装

## 📄 License

MIT License

## 👨‍💻 作者

Created by CodeBuddy
