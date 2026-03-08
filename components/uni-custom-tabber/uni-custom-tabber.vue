<template>
	<view class="custom-tabber">
		<view class="layout">
			<view 
				class="butt" 
				:class="{active: props.activeUrl === 'pages/calendar/calendar'}"
				@click="reLaunchTo('/pages/calendar/calendar')"
			>日历</view>
			<view class="center flex" @click="handleOpenCheckPopup">
				<text class="iconfont icon-22 text"></text>
			</view>
			<view 
				class="butt" 
				:class="{active: props.activeUrl === 'pages/user/user'}"
				@click="reLaunchTo('/pages/user/user')"
			>我的</view>
		</view>
		<view class="bottom-safe">
			
		</view>
		<uni-popup ref="checkPopup" type="bottom" border-radius="30rpx 30rpx 0 0">
			<uni-check @close="handleCloseCheckDialog" @refresh="handleRefresh"></uni-check>
		</uni-popup>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app'

const checkingObj = uniCloud.importObject("checkingObj")


const checkPopup = ref(null)
const ifChecked = ref(false)
const props = defineProps({
	activeUrl: {
		type: String
	}
})
	
const emit = defineEmits(['refresh'])
function handleRefresh () {
	emit('refresh')
}
async function handleOpenCheckPopup () {
	if (ifChecked.value) {
		uni.showToast({
			title: "您今天已经打卡过啦",
			icon: "none",
			duration: 2000
		})
		return 
	}
	checkPopup.value.open('bottom')
}

function reLaunchTo (url) {
	uni.reLaunch({
		url: url
	})
}

function handleCloseCheckDialog () {
	checkPopup.value.close()
}

onShow(async () => {
	ifChecked.value = await checkingObj.ifTodayChecked()
})
</script>

<style lang="scss" scoped>
.custom-tabber {
	position: fixed;
	bottom: 0;
	left: 0;
	width: 100%;
	height: fit-content;
	.layout {
		width: 100%;
		height: 110rpx;
		display: flex;
		justify-content: space-evenly;
		align-items: center;
		border-radius: 80rpx 80rpx 0 0;
		background: $dark;
		.butt {
			font-size: 32rpx;
			padding: 16rpx 40rpx;
			text-align: center;
			border-radius: 55rpx;
			color: $light;
			font-weight: 700;
			&.active {
				background-color: $light;
				color: $darker;
			}
		}
		.center {
			position: relative;
			top: -20rpx;
			height: 130rpx;
			width: 130rpx;
			background-color: $theme-pink;
			border: $darker 10rpx solid;
			border-radius: 50%;
			.text {
				font-size: 60rpx;
				color: $darkest;
			}
		}
	}
	.bottom-safe {
		background: $dark;
	}
	.test {
		width: 100%;
		height: 300rpx;
		border-radius: 30rpx 30rpx 0 0;
		background-color: $basic;
	}
}
</style>