export function checkLogin() {
  const token = uni.getStorageSync('uni_id_token')

  if (!token) {
    uni.navigateTo({
      url: '/uni_modules/uni-id-pages/pages/login/login-withpwd'
    })
    return false
  }

  return true
}
