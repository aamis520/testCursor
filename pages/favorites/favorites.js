Page({
  data: { items: [] },
  onBack() { wx.navigateBack({ delta: 1 }); },
  onNavChange(e) {
    const key = e.detail;
    if (key === 'home') {
      wx.redirectTo({ url: '/pages/index/index' });
    } else if (key === 'history') {
      wx.redirectTo({ url: '/pages/history/history' });
    }
  }
});