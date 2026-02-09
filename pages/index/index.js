/**
 * 首页逻辑
 */
const app = getApp();
const util = require('../../utils/util.js');
const request = require('../../utils/request.js');

Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 用户信息
    userInfo: null,
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    
    // 轮播图数据
    bannerList: [
      { id: 1, image: 'https://via.placeholder.com/750x400/1677ff/ffffff?text=Banner+1' },
      { id: 2, image: 'https://via.placeholder.com/750x400/52c41a/ffffff?text=Banner+2' },
      { id: 3, image: 'https://via.placeholder.com/750x400/faad14/ffffff?text=Banner+3' }
    ],
    currentBanner: 0,
    
    // 快捷入口
    gridList: [
      { id: 1, icon: '📱', name: '功能一', path: '' },
      { id: 2, icon: '🎯', name: '功能二', path: '' },
      { id: 3, icon: '🎨', name: '功能三', path: '' },
      { id: 4, icon: '⚙️', name: '功能四', path: '' }
    ],
    
    // 列表数据
    list: [],
    page: 1,
    pageSize: 10,
    hasMore: true,
    loading: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('页面加载', options);
    
    // 检查登录状态
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      });
    }
    
    // 加载数据
    this.loadData();
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    console.log('页面渲染完成');
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    console.log('页面显示');
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    console.log('页面隐藏');
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    console.log('页面卸载');
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    console.log('下拉刷新');
    this.refresh();
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    console.log('触底加载');
    this.loadMore();
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '微信小程序框架',
      path: '/pages/index/index',
      imageUrl: ''
    };
  },

  /**
   * 分享到朋友圈
   */
  onShareTimeline() {
    return {
      title: '微信小程序框架',
      query: '',
      imageUrl: ''
    };
  },

  /**
   * 轮播图切换事件
   */
  onBannerChange(e) {
    this.setData({
      currentBanner: e.detail.current
    });
  },

  /**
   * 轮播图点击事件
   */
  onBannerTap(e) {
    const { index } = e.currentTarget.dataset;
    const banner = this.data.bannerList[index];
    console.log('点击轮播图', banner);
    
    wx.showToast({
      title: `点击了轮播图 ${banner.id}`,
      icon: 'none'
    });
  },

  /**
   * 网格项点击事件
   */
  onGridTap(e) {
    const { item } = e.currentTarget.dataset;
    console.log('点击网格', item);
    
    if (item.path) {
      wx.navigateTo({
        url: item.path
      });
    } else {
      wx.showToast({
        title: `${item.name}功能开发中`,
        icon: 'none'
      });
    }
  },

  /**
   * 列表项点击事件
   */
  onListItemTap(e) {
    const { item } = e.currentTarget.dataset;
    console.log('点击列表项', item);
    
    wx.navigateTo({
      url: `/pages/detail/detail?id=${item.id}`
    });
  },

  /**
   * 获取用户信息（新版）
   */
  getUserProfile() {
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: (res) => {
        console.log('获取用户信息成功', res);
        
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        });
        
        // 保存用户信息
        app.setUserInfo(res.userInfo);
        
        // 调用登录接口
        this.login();
      },
      fail: (err) => {
        console.error('获取用户信息失败', err);
      }
    });
  },

  /**
   * 登录
   */
  async login() {
    try {
      // 获取微信登录凭证
      const loginRes = await wx.login();
      console.log('登录凭证', loginRes.code);
      
      // 调用后端登录接口
      const result = await request.post('/api/user/login', {
        code: loginRes.code,
        userInfo: this.data.userInfo
      });
      
      console.log('登录成功', result);
      
      // 保存 token
      app.setToken(result.data.token);
      
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });
    } catch (error) {
      console.error('登录失败', error);
      wx.showToast({
        title: '登录失败',
        icon: 'none'
      });
    }
  },

  /**
   * 加载数据
   */
  async loadData() {
    if (this.data.loading) return;
    
    this.setData({ loading: true });
    
    try {
      // 模拟数据请求
      const result = await this.fetchList();
      
      this.setData({
        list: result.data,
        loading: false
      });
    } catch (error) {
      console.error('加载数据失败', error);
      this.setData({ loading: false });
      
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  /**
   * 刷新数据
   */
  async refresh() {
    this.setData({
      page: 1,
      hasMore: true,
      list: []
    });
    
    await this.loadData();
    
    wx.stopPullDownRefresh();
  },

  /**
   * 加载更多
   */
  async loadMore() {
    if (this.data.loading || !this.data.hasMore) return;
    
    this.setData({
      page: this.data.page + 1
    });
    
    this.setData({ loading: true });
    
    try {
      const result = await this.fetchList();
      
      this.setData({
        list: [...this.data.list, ...result.data],
        hasMore: result.data.length >= this.data.pageSize,
        loading: false
      });
    } catch (error) {
      console.error('加载更多失败', error);
      this.setData({ loading: false });
    }
  },

  /**
   * 获取列表数据（示例）
   */
  fetchList() {
    // 实际项目中应该调用真实的 API
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = Array.from({ length: this.data.pageSize }, (_, i) => ({
          id: (this.data.page - 1) * this.data.pageSize + i + 1,
          title: `列表项 ${(this.data.page - 1) * this.data.pageSize + i + 1}`,
          desc: '这是一段描述文字',
          image: 'https://via.placeholder.com/200x200/1677ff/ffffff?text=Image',
          time: util.formatTime(new Date())
        }));
        
        resolve({ data });
      }, 500);
    });
    
    // 真实 API 调用示例：
    // return request.get('/api/list', {
    //   page: this.data.page,
    //   pageSize: this.data.pageSize
    // });
  }
});
