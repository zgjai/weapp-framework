/**
 * API 接口配置
 * 集中管理所有接口地址
 */

// 环境配置
const ENV = {
  DEV: 'https://dev-api.example.com',
  TEST: 'https://test-api.example.com',
  PROD: 'https://api.example.com'
};

// 当前环境
const CURRENT_ENV = 'DEV';

// 基础URL
const BASE_URL = ENV[CURRENT_ENV];

// API 接口列表
const API = {
  // 用户相关
  USER: {
    LOGIN: '/user/login',
    LOGOUT: '/user/logout',
    INFO: '/user/info',
    UPDATE: '/user/update',
    UPLOAD_AVATAR: '/user/avatar'
  },
  
  // 首页相关
  HOME: {
    BANNER: '/home/banner',
    NOTICE: '/home/notice',
    STATISTICS: '/home/statistics'
  },
  
  // 通用接口
  COMMON: {
    UPLOAD: '/common/upload',
    FEEDBACK: '/common/feedback',
    VERSION: '/common/version'
  }
};

module.exports = {
  BASE_URL,
  API,
  ENV
};
