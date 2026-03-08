<template>
	<view class="checkDetailLayout">
		<uni-showCheck :detail="checkDetail"></uni-showCheck>
	</view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
const checkDetail = ref({})
onLoad((e) => {
	console.log(e.id)
	checkDetail.value = uni.getStorageSync("checkDetailsList").find(item => item._id === e.id)
	console.log(checkDetail.value)
})
</script>

<style lang="scss" scoped>
.checkDetailLayout {
	width: 100%;
	height: 100vh;
	background: $theme-purple;
	padding: 50rpx 30rpx;
	:deep(.checkDetailPopup) {
		background-color: #fff;
	}
}
</style>
