/**
 * Button 按钮组件
 * 可复用的按钮组件，支持多种类型和状态
 */
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    // 按钮类型：primary / default / warn
    type: {
      type: String,
      value: 'default'
    },
    // 按钮尺寸：large / medium / small / mini
    size: {
      type: String,
      value: 'medium'
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      value: false
    },
    // 是否加载中
    loading: {
      type: Boolean,
      value: false
    },
    // 是否镂空按钮
    plain: {
      type: Boolean,
      value: false
    },
    // 按钮文字
    text: {
      type: String,
      value: '按钮'
    },
    // 打开方式：navigate / redirect / switchTab / reLaunch / app
    openType: {
      type: String,
      value: ''
    }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 点击事件
    onTap(e) {
      if (this.properties.disabled || this.properties.loading) {
        return;
      }
      this.triggerEvent('tap', e.detail);
    },
    
    // 获取用户信息
    onGetUserInfo(e) {
      this.triggerEvent('getuserinfo', e.detail);
    },
    
    // 获取手机号
    onGetPhoneNumber(e) {
      this.triggerEvent('getphonenumber', e.detail);
    },
    
    // 打开授权设置页
    onOpenSetting(e) {
      this.triggerEvent('opensetting', e.detail);
    }
  }
});
