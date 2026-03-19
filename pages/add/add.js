Page({
  data: {
    inputMode: 'manual', // manual | voice | ocr
    form: {
      name: '',
      category: '食品',
      expireDate: '',
      icon: '📦',
      remindDays: 7
    },
    categories: ['食品', '药品', '化妆品', '证件', '其他'],
    icons: ['📦', '🍎', '💊', '💄', '📄', '🥛', '🧴', '🍞'],
    recording: false,
    showIconPicker: false
  },

  switchMode(e) {
    this.setData({ inputMode: e.currentTarget.dataset.mode })
  },

  onNameInput(e) {
    this.setData({ 'form.name': e.detail.value })
  },

  onCategoryTap(e) {
    this.setData({ 'form.category': e.currentTarget.dataset.val })
  },

  onDateChange(e) {
    this.setData({ 'form.expireDate': e.detail.value })
  },

  onRemindChange(e) {
    this.setData({ 'form.remindDays': e.detail.value })
  },

  onIconTap(e) {
    this.setData({ 'form.icon': e.currentTarget.dataset.icon, showIconPicker: false })
  },

  toggleIconPicker() {
    this.setData({ showIconPicker: !this.data.showIconPicker })
  },

  // 语音输入
  startVoice() {
    const recorderManager = wx.getRecorderManager()
    this.setData({ recording: true })
    recorderManager.start({ duration: 10000, format: 'mp3' })
    recorderManager.onStop((res) => {
      this.setData({ recording: false })
      // 实际项目中调用语音识别API解析物品名和日期
      wx.showToast({ title: '识别中...', icon: 'loading' })
      setTimeout(() => {
        wx.showToast({ title: '请手动确认信息', icon: 'none' })
      }, 1500)
    })
  },

  stopVoice() {
    const recorderManager = wx.getRecorderManager()
    recorderManager.stop()
  },

  // OCR拍照
  takePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['camera'],
      success: (res) => {
        const filePath = res.tempFiles[0].tempFilePath
        // 实际项目中上传图片调用OCR接口识别有效期
        wx.showToast({ title: 'OCR识别中...', icon: 'loading' })
        setTimeout(() => {
          wx.showToast({ title: '请手动确认日期', icon: 'none' })
        }, 1500)
      }
    })
  },

  submit() {
    const { name, expireDate, category, icon, remindDays } = this.data.form
    if (!name) return wx.showToast({ title: '请输入物品名称', icon: 'none' })
    if (!expireDate) return wx.showToast({ title: '请选择有效期', icon: 'none' })

    const app = getApp()
    const newItem = {
      id: Date.now().toString(),
      name, category, icon, expireDate, remindDays,
      createTime: new Date().toISOString()
    }
    app.globalData.items.push(newItem)
    app.saveItems()

    wx.showToast({ title: '添加成功', icon: 'success' })
    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' })
    }, 800)
  }
})
