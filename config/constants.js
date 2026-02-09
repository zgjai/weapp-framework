/**
 * 常量配置
 * 全局常量定义
 */

// 页面路径
const PAGES = {
  INDEX: '/pages/index/index',
  LOGS: '/pages/logs/logs',
  LOGIN: '/pages/login/login',
  PROFILE: '/pages/profile/profile'
};

// 缓存时间（秒）
const CACHE_TIME = {
  SHORT: 60,        // 1分钟
  MEDIUM: 300,      // 5分钟
  LONG: 3600,       // 1小时
  DAY: 86400        // 1天
};

// 分页配置
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_SIZE: 10,
  MAX_SIZE: 100
};

// 正则表达式
const REGEX = {
  PHONE: /^1[3-9]\d{9}$/,
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  ID_CARD: /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
};

// 错误码
const ERROR_CODE = {
  SUCCESS: 200,
  PARAM_ERROR: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
};

module.exports = {
  PAGES,
  CACHE_TIME,
  PAGINATION,
  REGEX,
  ERROR_CODE
};
