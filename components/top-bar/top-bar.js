Component({
  properties: {
    title: { type: String, value: '绘本工坊' },
    showBack: { type: Boolean, value: false },
    showSettings: { type: Boolean, value: true },
    backgroundColor: { type: String, value: '#D7AE7B' }
  },
  data: { statusBarHeight: 20 },
  lifetimes: {
    attached() {
      const info = wx.getSystemInfoSync() || {};
      this.setData({ statusBarHeight: info.statusBarHeight || 20 });
    }
  },
  methods: {
    onBackTap() { this.triggerEvent('back'); },
    onSettingsTap() { this.triggerEvent('settings'); }
  }
});