/**
 * 微信小程序入口文件
 * App() 函数用于注册小程序，接收一个 Object 参数，指定小程序的生命周期回调等
 */
App({
  /**
   * 全局数据
   */
  globalData: {
    userInfo: null,        // 用户信息
    token: '',             // 登录凭证
    isLogin: false,        // 登录状态
    systemInfo: null,      // 设备信息
    statusBarHeight: 0,    // 状态栏高度
    navBarHeight: 0        // 导航栏高度
  },

  /**
   * 小程序初始化完成时触发（全局只触发一次）
   */
  onLaunch(options) {
    console.log('小程序启动', options);
    
    // 获取设备信息
    this.getSystemInfo();
    
    // 检查更新
    this.checkUpdate();
    
    // 检查登录状态
    this.checkLoginStatus();
    
    // 初始化全局事件监听
    this.initGlobalEvent();
  },

  /**
   * 小程序启动或从后台进入前台显示时触发
   */
  onShow(options) {
    console.log('小程序显示', options);
  },

  /**
   * 小程序从前台进入后台时触发
   */
  onHide() {
    console.log('小程序隐藏');
  },

  /**
   * 小程序发生脚本错误或 API 调用报错时触发
   */
  onError(msg) {
    console.error('小程序错误', msg);
    // 可以在这里上报错误日志
  },

  /**
   * 小程序要打开的页面不存在时触发
   */
  onPageNotFound(res) {
    console.error('页面不存在', res);
    wx.redirectTo({
      url: '/pages/index/index'
    });
  },

  /**
   * 获取设备信息
   */
  getSystemInfo() {
    try {
      const systemInfo = wx.getSystemInfoSync();
      this.globalData.systemInfo = systemInfo;
      
      // 计算状态栏和导航栏高度
      this.globalData.statusBarHeight = systemInfo.statusBarHeight || 0;
      // 导航栏高度 = 状态栏高度 + 44（iOS）或 48（Android）
      const isIOS = systemInfo.system.toLowerCase().includes('ios');
      this.globalData.navBarHeight = this.globalData.statusBarHeight + (isIOS ? 44 : 48);
      
      console.log('设备信息', systemInfo);
    } catch (e) {
      console.error('获取设备信息失败', e);
    }
  },

  /**
   * 检查小程序更新
   */
  checkUpdate() {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager();
      
      updateManager.onCheckForUpdate((res) => {
        console.log('检查更新', res.hasUpdate);
      });
      
      updateManager.onUpdateReady(() => {
        wx.showModal({
          title: '更新提示',
          content: '新版本已经准备好，是否重启应用？',
          success(res) {
            if (res.confirm) {
              updateManager.applyUpdate();
            }
          }
        });
      });
      
      updateManager.onUpdateFailed(() => {
        wx.showModal({
          title: '更新提示',
          content: '新版本下载失败',
          showCancel: false
        });
      });
    }
  },

  /**
   * 检查登录状态
   */
  checkLoginStatus() {
    const storageUtil = require('./utils/storage.js');
    const token = storageUtil.get('token');
    const userInfo = storageUtil.get('userInfo');
    
    if (token && userInfo) {
      this.globalData.token = token;
      this.globalData.userInfo = userInfo;
      this.globalData.isLogin = true;
    }
  },

  /**
   * 初始化全局事件监听
   */
  initGlobalEvent() {
    // 监听网络状态变化
    wx.onNetworkStatusChange((res) => {
      console.log('网络状态变化', res);
      if (!res.isConnected) {
        wx.showToast({
          title: '网络连接已断开',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 设置用户信息
   * @param {Object} userInfo - 用户信息对象
   */
  setUserInfo(userInfo) {
    this.globalData.userInfo = userInfo;
    const storageUtil = require('./utils/storage.js');
    storageUtil.set('userInfo', userInfo);
  },

  /**
   * 设置登录凭证
   * @param {String} token - 登录凭证
   */
  setToken(token) {
    this.globalData.token = token;
    this.globalData.isLogin = true;
    const storageUtil = require('./utils/storage.js');
    storageUtil.set('token', token);
  },

  /**
   * 清除登录信息
   */
  clearLoginInfo() {
    this.globalData.token = '';
    this.globalData.userInfo = null;
    this.globalData.isLogin = false;
    const storageUtil = require('./utils/storage.js');
    storageUtil.remove('token');
    storageUtil.remove('userInfo');
  }
});
