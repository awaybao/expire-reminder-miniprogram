const { getDaysLeft, getStatus, getStatusText } = require('../../utils/date')

Page({
  data: {
    summary: { expired: 0, warning: 0, normal: 0 },
    urgentItems: [],
    normalItems: [],
    filter: 'all' // all | expired | warning | normal
  },

  onShow() {
    this.loadItems()
  },

  loadItems() {
    const app = getApp()
    const allItems = app.globalData.items || []

    const processed = allItems.map(item => {
      const daysLeft = getDaysLeft(item.expireDate)
      return {
        ...item,
        daysLeft,
        status: getStatus(daysLeft),
        statusText: getStatusText(daysLeft)
      }
    }).sort((a, b) => a.daysLeft - b.daysLeft)

    const summary = { expired: 0, warning: 0, normal: 0 }
    processed.forEach(item => {
      if (item.status === 'expired') summary.expired++
      else if (item.status === 'warning') summary.warning++
      else summary.normal++
    })

    this.setData({
      summary,
      urgentItems: processed.filter(i => i.status === 'expired' || i.status === 'warning'),
      normalItems: processed.filter(i => i.status === 'normal')
    })
  },

  goAdd() {
    wx.switchTab({ url: '/pages/add/add' })
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` })
  },

  onFilterTap(e) {
    this.setData({ filter: e.currentTarget.dataset.type })
  }
})
