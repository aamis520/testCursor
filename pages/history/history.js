Page({
  data: {
    items: [
      { id: 1, title: '莉莉与蘑菇树', time: '今天 12:30' },
      { id: 2, title: '月亮与萤火虫', time: '昨天 20:05' },
      { id: 3, title: '会唱歌的石头', time: '本周一 09:12' }
    ]
  },

  onBack() { wx.navigateBack({ delta: 1 }); },
  onNavChange(e) {
    const key = e.detail;
    if (key === 'home') {
      wx.redirectTo({ url: '/pages/index/index' });
    } else if (key === 'favorites') {
      wx.redirectTo({ url: '/pages/favorites/favorites' });
    }
  }
});