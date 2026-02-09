/**
 * 本地存储封装
 * 提供统一的本地数据存取接口，支持同步/异步操作
 */

/**
 * 存储键名常量
 */
const STORAGE_KEYS = {
  TOKEN: 'token',           // 登录token
  USER_INFO: 'userInfo',    // 用户信息
  HISTORY: 'searchHistory', // 搜索历史
  SETTINGS: 'settings'      // 用户设置
};

/**
 * 同步存储数据
 * @param {string} key - 键名
 * @param {any} value - 值
 * @returns {boolean} 是否成功
 */
const setSync = (key, value) => {
  try {
    wx.setStorageSync(key, value);
    return true;
  } catch (e) {
    console.error('存储失败:', e);
    return false;
  }
};

/**
 * 同步获取数据
 * @param {string} key - 键名
 * @param {any} defaultValue - 默认值
 * @returns {any} 存储的值
 */
const getSync = (key, defaultValue = null) => {
  try {
    const value = wx.getStorageSync(key);
    return value !== undefined ? value : defaultValue;
  } catch (e) {
    console.error('读取失败:', e);
    return defaultValue;
  }
};

/**
 * 同步移除数据
 * @param {string} key - 键名
 * @returns {boolean} 是否成功
 */
const removeSync = (key) => {
  try {
    wx.removeStorageSync(key);
    return true;
  } catch (e) {
    console.error('移除失败:', e);
    return false;
  }
};

/**
 * 同步清空所有数据
 * @returns {boolean} 是否成功
 */
const clearSync = () => {
  try {
    wx.clearStorageSync();
    return true;
  } catch (e) {
    console.error('清空失败:', e);
    return false;
  }
};

/**
 * 异步存储数据
 * @param {string} key - 键名
 * @param {any} value - 值
 * @returns {Promise<boolean>}
 */
const set = (key, value) => {
  return new Promise((resolve, reject) => {
    wx.setStorage({
      key,
      data: value,
      success: () => resolve(true),
      fail: (err) => {
        console.error('存储失败:', err);
        reject(err);
      }
    });
  });
};

/**
 * 异步获取数据
 * @param {string} key - 键名
 * @returns {Promise<any>}
 */
const get = (key) => {
  return new Promise((resolve, reject) => {
    wx.getStorage({
      key,
      success: (res) => resolve(res.data),
      fail: (err) => {
        // 如果key不存在，返回null而不是报错
        if (err.errMsg && err.errMsg.includes('not found')) {
          resolve(null);
        } else {
          reject(err);
        }
      }
    });
  });
};

/**
 * 异步移除数据
 * @param {string} key - 键名
 * @returns {Promise<boolean>}
 */
const remove = (key) => {
  return new Promise((resolve, reject) => {
    wx.removeStorage({
      key,
      success: () => resolve(true),
      fail: reject
    });
  });
};

/**
 * 异步获取所有key
 * @returns {Promise<Array<string>>}
 */
const getKeys = () => {
  return new Promise((resolve, reject) => {
    wx.getStorageInfo({
      success: (res) => resolve(res.keys),
      fail: reject
    });
  });
};

/**
 * 异步清空所有数据
 * @returns {Promise<boolean>}
 */
const clear = () => {
  return new Promise((resolve, reject) => {
    wx.clearStorage({
      success: () => resolve(true),
      fail: reject
    });
  });
};

/**
 * 存储用户信息
 * @param {Object} userInfo - 用户信息
 */
const setUserInfo = (userInfo) => {
  return setSync(STORAGE_KEYS.USER_INFO, userInfo);
};

/**
 * 获取用户信息
 * @returns {Object|null}
 */
const getUserInfo = () => {
  return getSync(STORAGE_KEYS.USER_INFO);
};

/**
 * 存储token
 * @param {string} token - 登录token
 */
const setToken = (token) => {
  return setSync(STORAGE_KEYS.TOKEN, token);
};

/**
 * 获取token
 * @returns {string|null}
 */
const getToken = () => {
  return getSync(STORAGE_KEYS.TOKEN);
};

/**
 * 清除登录信息
 */
const clearLoginInfo = () => {
  removeSync(STORAGE_KEYS.TOKEN);
  removeSync(STORAGE_KEYS.USER_INFO);
};

/**
 * 添加搜索历史
 * @param {string} keyword - 搜索关键词
 * @param {number} maxCount - 最大保存数量
 */
const addSearchHistory = (keyword, maxCount = 20) => {
  if (!keyword || keyword.trim() === '') return;
  
  let history = getSync(STORAGE_KEYS.HISTORY, []);
  keyword = keyword.trim();
  
  // 移除重复项
  history = history.filter(item => item !== keyword);
  // 添加到开头
  history.unshift(keyword);
  // 限制数量
  if (history.length > maxCount) {
    history = history.slice(0, maxCount);
  }
  
  setSync(STORAGE_KEYS.HISTORY, history);
};

/**
 * 获取搜索历史
 * @returns {Array<string>}
 */
const getSearchHistory = () => {
  return getSync(STORAGE_KEYS.HISTORY, []);
};

/**
 * 清空搜索历史
 */
const clearSearchHistory = () => {
  removeSync(STORAGE_KEYS.HISTORY);
};

module.exports = {
  STORAGE_KEYS,
  setSync,
  getSync,
  removeSync,
  clearSync,
  set,
  get,
  remove,
  getKeys,
  clear,
  setUserInfo,
  getUserInfo,
  setToken,
  getToken,
  clearLoginInfo,
  addSearchHistory,
  getSearchHistory,
  clearSearchHistory
};
