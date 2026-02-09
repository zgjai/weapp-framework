/**
 * Modal 模态框组件
 * 可复用的弹窗组件
 */
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    // 是否显示
    visible: {
      type: Boolean,
      value: false
    },
    // 标题
    title: {
      type: String,
      value: '提示'
    },
    // 内容
    content: {
      type: String,
      value: ''
    },
    // 确认按钮文字
    confirmText: {
      type: String,
      value: '确定'
    },
    // 取消按钮文字
    cancelText: {
      type: String,
      value: '取消'
    },
    // 是否显示取消按钮
    showCancel: {
      type: Boolean,
      value: true
    },
    // 确认按钮颜色
    confirmColor: {
      type: String,
      value: '#1677ff'
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    isShow: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 显示动画
    show() {
      this.setData({ isShow: true });
    },
    
    // 隐藏动画
    hide() {
      this.setData({ isShow: false });
    },
    
    // 点击遮罩层关闭
    onMaskClick() {
      this.hide();
      this.triggerEvent('close');
    },
    
    // 点击确认按钮
    onConfirm() {
      this.hide();
      this.triggerEvent('confirm');
    },
    
    // 点击取消按钮
    onCancel() {
      this.hide();
      this.triggerEvent('cancel');
    }
  },

  /**
   * 组件生命周期
   */
  observers: {
    'visible': function(visible) {
      if (visible) {
        this.show();
      } else {
        this.hide();
      }
    }
  }
});
