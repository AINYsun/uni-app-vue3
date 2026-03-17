
// 导航跳转
export const to = (url: string, params = {}) => {
  return uni.navigateTo({
    url,
    success: function (res) {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit("acceptDataFromOpenerPage", {
        data: params,
      });
    },
  });
};
