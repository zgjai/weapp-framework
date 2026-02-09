/**
 * 常用工具函数封装
 */

/**
 * 格式化日期
 * @param {Date|number|string} date - 日期对象或时间戳
 * @param {string} format - 格式字符串，如 'yyyy-MM-dd hh:mm:ss'
 * @returns {string} 格式化后的日期字符串
 */
const formatDate = (date, format = 'yyyy-MM-dd') => {
  if (!date) return '';
  
  date = typeof date === 'object' ? date : new Date(date);
  
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();
  
  const formatMap = {
    'yyyy': year,
    'MM': String(month).padStart(2, '0'),
    'dd': String(day).padStart(2, '0'),
    'hh': String(hour).padStart(2, '0'),
    'mm': String(minute).padStart(2, '0'),
    'ss': String(second).padStart(2, '0')
  };
  
  return format.replace(/yyyy|MM|dd|hh|mm|ss/g, match => formatMap[match]);
};

/**
 * 格式化时间（相对时间）
 * @param {number} timestamp - 时间戳
 * @returns {string} 相对时间描述
 */
const formatRelativeTime = (timestamp) => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  
  if (diff < minute) {
    return '刚刚';
  } else if (diff < hour) {
    return Math.floor(diff / minute) + '分钟前';
  } else if (diff < day) {
    return Math.floor(diff / hour) + '小时前';
  } else if (diff < week) {
    return Math.floor(diff / day) + '天前';
  } else if (diff < month) {
    return Math.floor(diff / week) + '周前';
  } else {
    return formatDate(timestamp);
  }
};

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function}
 */
const throttle = (func, wait = 500) => {
  let timeout = null;
  return function(...args) {
    if (!timeout) {
      func.apply(this, args);
      timeout = setTimeout(() => {
        timeout = null;
      }, wait);
    }
  };
};

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function}
 */
const debounce = (func, wait = 500) => {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
};

/**
 * 深拷贝
 * @param {any} obj - 要拷贝的对象
 * @returns {any} 拷贝后的对象
 */
const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  if (obj instanceof Object) {
    const copy = {};
    Object.keys(obj).forEach(key => {
      copy[key] = deepClone(obj[key]);
    });
    return copy;
  }
  return obj;
};

/**
 * 检查是否为空
 * @param {any} value - 要检查的值
 * @returns {boolean}
 */
const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};

/**
 * 显示提示信息
 * @param {string} title - 提示内容
 * @param {string} icon - 图标类型：success/error/loading/none
 * @param {number} duration - 显示时长
 */
const showToast = (title, icon = 'none', duration = 2000) => {
  wx.showToast({
    title,
    icon,
    duration,
    mask: true
  });
};

/**
 * 显示确认对话框
 * @param {string} title - 标题
 * @param {string} content - 内容
 * @returns {Promise<boolean>}
 */
const showConfirm = (title, content) => {
  return new Promise((resolve) => {
    wx.showModal({
      title,
      content,
      showCancel: true,
      success: (res) => {
        resolve(res.confirm);
      }
    });
  });
};

/**
 * 获取页面路径参数
 * @returns {Object} 参数对象
 */
const getPageParams = () => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  return currentPage.options || {};
};

/**
 * 跳转到指定页面
 * @param {string} url - 页面路径
 * @param {Object} params - 参数对象
 * @param {string} type - 跳转类型：navigate/redirect/switchTab/reLaunch
 */
const navigateTo = (url, params = {}, type = 'navigate') => {
  // 构建参数字符串
  const queryString = Object.keys(params)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  
  const fullUrl = queryString ? `${url}?${queryString}` : url;
  
  switch (type) {
    case 'redirect':
      wx.redirectTo({ url: fullUrl });
      break;
    case 'switchTab':
      wx.switchTab({ url: fullUrl });
      break;
    case 'reLaunch':
      wx.reLaunch({ url: fullUrl });
      break;
    default:
      wx.navigateTo({ url: fullUrl });
  }
};

module.exports = {
  formatDate,
  formatRelativeTime,
  throttle,
  debounce,
  deepClone,
  isEmpty,
  showToast,
  showConfirm,
  getPageParams,
  navigateTo
};
