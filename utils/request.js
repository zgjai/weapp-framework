/**
 * 网络请求封装
 * 提供统一的请求拦截、错误处理、loading控制等功能
 */

// 基础配置
const BASE_URL = require('../config/api').BASE_URL;
const API_TIMEOUT = 30000;

/**
 * 请求拦截器
 * 在发送请求前统一处理
 */
const requestInterceptor = (options) => {
  // 添加token
  const token = wx.getStorageSync('token');
  if (token) {
    options.header = options.header || {};
    options.header['Authorization'] = `Bearer ${token}`;
  }
  
  // 添加通用header
  options.header = {
    'Content-Type': 'application/json',
    ...options.header
  };
  
  return options;
};

/**
 * 响应拦截器
 * 统一处理响应结果
 */
const responseInterceptor = (response) => {
  const { statusCode, data } = response;
  
  // HTTP状态码处理
  if (statusCode === 200) {
    // 业务状态码处理
    if (data.code === 200 || data.code === 0) {
      return data.data || data;
    } else if (data.code === 401) {
      // 未登录或token过期
      handleUnauthorized();
      return Promise.reject(new Error(data.message || '登录已过期'));
    } else {
      return Promise.reject(new Error(data.message || '请求失败'));
    }
  } else if (statusCode === 401) {
    handleUnauthorized();
    return Promise.reject(new Error('登录已过期'));
  } else {
    return Promise.reject(new Error(`请求失败: ${statusCode}`));
  }
};

/**
 * 处理未授权
 */
const handleUnauthorized = () => {
  wx.removeStorageSync('token');
  wx.removeStorageSync('userInfo');
  
  // 跳转到登录页
  wx.navigateTo({
    url: '/pages/login/login'
  });
};

/**
 * 统一请求方法
 * @param {Object} options - 请求配置
 * @param {boolean} showLoading - 是否显示loading
 */
const request = (options, showLoading = true) => {
  return new Promise((resolve, reject) => {
    // 显示loading
    if (showLoading) {
      wx.showLoading({
        title: '加载中...',
        mask: true
      });
    }
    
    // 请求拦截
    options = requestInterceptor(options);
    
    // 发起请求
    wx.request({
      url: `${BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: options.header,
      timeout: options.timeout || API_TIMEOUT,
      success: (res) => {
        // 响应拦截
        responseInterceptor(res)
          .then(resolve)
          .catch(reject);
      },
      fail: (err) => {
        console.error('请求失败:', err);
        reject(new Error('网络请求失败，请检查网络'));
      },
      complete: () => {
        if (showLoading) {
          wx.hideLoading();
        }
      }
    });
  });
};

/**
 * GET请求
 */
const get = (url, params = {}, showLoading = true) => {
  return request({
    url,
    method: 'GET',
    data: params
  }, showLoading);
};

/**
 * POST请求
 */
const post = (url, data = {}, showLoading = true) => {
  return request({
    url,
    method: 'POST',
    data
  }, showLoading);
};

/**
 * PUT请求
 */
const put = (url, data = {}, showLoading = true) => {
  return request({
    url,
    method: 'PUT',
    data
  }, showLoading);
};

/**
 * DELETE请求
 */
const del = (url, data = {}, showLoading = true) => {
  return request({
    url,
    method: 'DELETE',
    data
  }, showLoading);
};

/**
 * 上传文件
 */
const upload = (url, filePath, formData = {}) => {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token');
    
    wx.uploadFile({
      url: `${BASE_URL}${url}`,
      filePath,
      name: 'file',
      formData,
      header: {
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          const data = JSON.parse(res.data);
          resolve(data);
        } else {
          reject(new Error('上传失败'));
        }
      },
      fail: reject
    });
  });
};

module.exports = {
  request,
  get,
  post,
  put,
  del,
  upload
};
