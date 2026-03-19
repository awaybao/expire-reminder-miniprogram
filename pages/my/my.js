Page({
  data: {
    stats: { total: 0, expired: 0, warning: 0 }
  },

  onShow() {
    const app = getApp()
    const items = app.globalData.items || []
    const { getDaysLeft, getStatus } = require('../../utils/date')
    let expired = 0, warning = 0
    items.forEach(item => {
      const s = getStatus(getDaysLeft(item.expireDate))
      if (s === 'expired') expired++
      else if (s === 'warning') warning++
    })
    this.setData({ stats: { total: items.length, expired, warning } })
  },

  clearExpired() {
    wx.showModal({
      title: '确认清除',
      content: '将删除所有已过期物品',
      success: (res) => {
        if (!res.confirm) return
        const app = getApp()
        const { getDaysLeft } = require('../../utils/date')
        app.globalData.items = app.globalData.items.filter(
          item => getDaysLeft(item.expireDate) >= 0
        )
        app.saveItems()
        wx.showToast({ title: '已清除', icon: 'success' })
        this.onShow()
      }
    })
  },

  goSubscribe() {
    wx.showToast({ title: '请在小程序设置中开启订阅消息', icon: 'none', duration: 2000 })
  }
})
