import {computed, ref} from 'vue'
// 同步获取系统信息
const SYSTEM_INFO = uni.getSystemInfoSync()
// 状态栏高度
export const getStatusBarHeight = () => SYSTEM_INFO.statusBarHeight || 15


export const getTitleBarHeight = () => {
	// #ifdef MP-WEIXIN
	// 菜单栏按钮
	const MENU_BUTTON = uni.getMenuButtonBoundingClientRect()
	const titleBarHeight = (MENU_BUTTON.top - getStatusBarHeight()) * 2 + MENU_BUTTON.height
	return titleBarHeight
	// #endif
	// #ifdef H5
	return 40
	// #endif
}

export const getNavBarHeight = () => {
	const height = getStatusBarHeight() + getTitleBarHeight()
	return height
}