/**
 * 日志页面逻辑
 */
const util = require('../../utils/util.js');
const storage = require('../../utils/storage.js');

Page({
  /**
   * 页面的初始数据
   */
  data: {
    logs: [],
    filterType: 'all', // all, info, warning, error
    filterTypes: [
      { value: 'all', label: '全部' },
      { value: 'info', label: '信息' },
      { value: 'warning', label: '警告' },
      { value: 'error', label: '错误' }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('日志页面加载', options);
    this.loadLogs();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 每次显示页面时刷新日志
    this.loadLogs();
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadLogs();
    wx.stopPullDownRefresh();
  },

  /**
   * 加载日志数据
   */
  loadLogs() {
    // 从本地存储读取日志
    let logs = storage.get('logs') || [];
    
    // 如果没有日志，生成示例日志
    if (logs.length === 0) {
      logs = this.generateSampleLogs();
      storage.set('logs', logs);
    }
    
    // 格式化日志时间
    logs = logs.map(log => ({
      ...log,
      timeStr: util.formatTime(new Date(log.timestamp))
    }));
    
    this.setData({ logs });
  },

  /**
   * 生成示例日志
   */
  generateSampleLogs() {
    const now = Date.now();
    const types = ['info', 'warning', 'error'];
    const messages = {
      info: [
        '用户登录成功',
        '页面加载完成',
        '数据同步成功',
        '操作执行成功'
      ],
      warning: [
        '网络连接不稳定',
        '数据加载较慢',
        '缓存即将过期',
        '存储空间不足'
      ],
      error: [
        '网络请求失败',
        '数据解析错误',
        '操作权限不足',
        '服务器响应超时'
      ]
    };
    
    return Array.from({ length: 20 }, (_, i) => {
      const type = types[Math.floor(Math.random() * types.length)];
      const messageList = messages[type];
      const message = messageList[Math.floor(Math.random() * messageList.length)];
      
      return {
        id: i + 1,
        type,
        message,
        timestamp: now - i * 60000 * Math.floor(Math.random() * 10),
        detail: `详细信息：这是第 ${i + 1} 条日志的详细说明`
      };
    });
  },

  /**
   * 切换筛选类型
   */
  onFilterChange(e) {
    const { value } = e.currentTarget.dataset;
    this.setData({ filterType: value });
  },

  /**
   * 获取筛选后的日志
   */
  getFilteredLogs() {
    const { logs, filterType } = this.data;
    if (filterType === 'all') {
      return logs;
    }
    return logs.filter(log => log.type === filterType);
  },

  /**
   * 查看日志详情
   */
  onLogTap(e) {
    const { log } = e.currentTarget.dataset;
    
    wx.showModal({
      title: '日志详情',
      content: `类型：${log.type}\n时间：${log.timeStr}\n消息：${log.message}\n${log.detail}`,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  /**
   * 清空日志
   */
  onClearLogs() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有日志吗？',
      success: (res) => {
        if (res.confirm) {
          storage.remove('logs');
          this.setData({ logs: [] });
          
          wx.showToast({
            title: '已清空',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 导出日志
   */
  onExportLogs() {
    const { logs } = this.data;
    
    if (logs.length === 0) {
      wx.showToast({
        title: '暂无日志',
        icon: 'none'
      });
      return;
    }
    
    // 将日志转换为文本格式
    const logText = logs.map(log => {
      return `[${log.type.toUpperCase()}] ${log.timeStr}\n${log.message}\n${log.detail}\n${'='.repeat(50)}`;
    }).join('\n');
    
    // 复制到剪贴板
    wx.setClipboardData({
      data: logText,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success'
        });
      }
    });
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: '日志记录',
      path: '/pages/logs/logs'
    };
  }
});
