/**
 * Loading 加载组件
 * 可复用的加载动画组件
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
    // 提示文字
    text: {
      type: String,
      value: '加载中...'
    },
    // 遮罩层透明度
    maskOpacity: {
      type: Number,
      value: 0.6
    },
    // 是否可以点击遮罩关闭
    maskClosable: {
      type: Boolean,
      value: false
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
    // 显示
    show() {
      this.setData({ isShow: true });
    },
    
    // 隐藏
    hide() {
      this.setData({ isShow: false });
    },
    
    // 点击遮罩
    onMaskClick() {
      if (this.properties.maskClosable) {
        this.hide();
        this.triggerEvent('close');
      }
    }
  },

  /**
   * 属性监听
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
