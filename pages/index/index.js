const recorder = wx.getRecorderManager();

Page({
  data: {
    sampleImage: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1600&q=80',
    sampleText: '在遥远的魔法森林里，住着一位名叫莉莉的小女孩。她每天都会带着她的狐狸朋友阿福去探索森林的秘密。这天，他们发现了一棵会发光的蘑菇树……',
    inputValue: ''
  },

  onBack() { wx.navigateBack({ delta: 1 }); },
  onSettings() { wx.showToast({ title: '打开设置', icon: 'none' }); },

  onInput(e) { this.setData({ inputValue: e.detail.value }); },
  onSubmit() {
    const text = this.data.inputValue.trim();
    if (!text) return wx.showToast({ title: '请输入主题', icon: 'none' });
    wx.showToast({ title: '生成中…', icon: 'none' });
  },

  onMicTap() {
    wx.showToast({ title: '开始录音', icon: 'none' });
    recorder.start({
      duration: 3000,
      sampleRate: 16000,
      numberOfChannels: 1,
      format: 'mp3'
    });

    recorder.onStop((res) => {
      wx.showToast({ title: '录音完成', icon: 'none' });
      const seconds = Math.round((res.duration || 0) / 1000);
      this.setData({ inputValue: `语音识别示例：已录制约${seconds}秒（请在真实项目中接入语音转文字服务）` });
    });

    setTimeout(() => { recorder.stop(); }, 3200);
  },

  onStoryTap() {
    wx.showToast({ title: '打开故事详情', icon: 'none' });
  },

  onNavChange(e) {
    const key = e.detail;
    if (key === 'home') return;
    if (key === 'history') {
      wx.redirectTo({ url: '/pages/history/history' });
    } else if (key === 'favorites') {
      wx.redirectTo({ url: '/pages/favorites/favorites' });
    }
  }
});