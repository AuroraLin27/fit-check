<template>
	<view class="custom-nav" :style="{height: getNavBarHeight() + 'px'}">
		<view :style="{height: getStatusBarHeight() + 'px'}"></view>
		<view class="titlebar flex" :style="{height: getTitleBarHeight() + 'px'}">
			<text>我的日历</text>
		</view>
	</view>
</template>

<script setup>
import { getNavBarHeight, getStatusBarHeight, getTitleBarHeight } from '../../utils/safe-height';

</script>

<style lang="scss" scoped>
.custom-nav {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	background-color: $theme-purple;
	.titlebar {
		font-size: 34rpx;
		font-weight: 700;
		color: $darker;
	}
}
</style>