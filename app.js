App({
  globalData: {
    items: [] // 全局物品数据
  },

  onLaunch() {
    // 从本地存储加载数据
    const items = wx.getStorageSync('items') || []
    this.globalData.items = items
  },

  saveItems() {
    wx.setStorageSync('items', this.globalData.items)
  }
})
