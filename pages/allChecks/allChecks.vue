<template>
	<view class="allChecksLayout">
		<view class="checkItem" v-for="item in checkDetailsList" :key="item._id">
			<view class="item flex">
				<view class="title">
					打卡时间
				</view>
				<view class="content">
					{{dayjs(item.date).format("YYYY年MM月DD日")}}
				</view>
			</view>
			<view class="item flex">
				<view class="title">
					运动时长
				</view>
				<view class="content">
					{{Math.floor(item.duration / 60)}}小时{{item.duration % 60}}分钟
				</view>
			</view>
			<view class="item flex">
				<view class="title">
					运动类型
				</view>
				<view class="content">
					{{item.fitType.map(i => fitType[i].label).join(', ')}}
				</view>
			</view>
			<view class="more" @click="handleOpenMore(item._id)">查看详情</view>
		</view>
		<view class="nomore flex" v-if="noData">
			已经到底啦
		</view>
		<view class="toTop flex" v-if="showScrollToTop" @click="scrollToTop">
			↑
		</view>
	</view>
</template>

<script setup>
import { onReachBottom, onLoad, onPageScroll } from '@dcloudio/uni-app'
import { ref } from 'vue';
import dayjs from 'dayjs';

const queryParams = ref({
	pageNum: 1,
	pageSize: 6
})
const showScrollToTop = ref(false)
const fitType = ref([
	{
		label: '无氧',
		value: 0
	},
	{
		label: '有氧',
		value: 1
	}
])
const noData = ref(false)
const checkingObj = uniCloud.importObject("checkingObj")
const checkDetailsList = ref([])

function handleOpenMore (id) {
	uni.navigateTo({
		url: `/pages/checkDetail/checkDetail?id=${id}`
	})
}

async function getCheckDetails () {
	try {
		const res = await checkingObj.getChecks(queryParams.value)
		checkDetailsList.value = checkDetailsList.value.concat(res)
		if (res.length < queryParams.value.pageSize) noData.value = true
		uni.setStorageSync('checkDetailsList', checkDetailsList.value)
	} catch (err) {
		uni.showToast({
			title: err,
			icon: Error
		})
	}
}
function scrollToTop () {
	uni.pageScrollTo({
		duration: 200,
		scrollTop: 0
	})
}
onPageScroll((e) => {
	showScrollToTop.value = e.scrollTop > 500
})
onLoad(() => {
	getCheckDetails()
})
onReachBottom(() => {
	if (noData.value) return 
	queryParams.value.pageNum ++
	getCheckDetails()
})
</script>

<style lang="scss" scoped>
.allChecksLayout {
	width: 100%;
	min-height: 100vh;
	background: $theme-purple;
	padding: 30rpx;
	.checkItem {
		position: relative;
		width: 100%;
		height: 250rpx;
		margin-bottom: 20rpx;
		border-radius: 20rpx;
		background-color: #fff;
		display: flex;
		flex-direction: column;
		padding: 20rpx;
		&:nth-child(2n) {
			background-color: $light;
		}
		.item {
			flex: 1;
			display: flex;
			gap: 20rpx;
			justify-content: flex-start;
			font-size: 32rpx;
			.title {
				font-weight: 700;
				color: $darker;
			}
			.content {
				color: $dark;
			}
		}
		.more {
			position: absolute;
			top: 30rpx;
			right: 30rpx;
			text-decoration: underline;
			color: $basic-deep;
		}
	}
	.nomore {
		width: 100%;
		height: 200rpx;
		font-size: 32rpx;
		font-weight: 600;
		color: $dark;
	}
	.toTop {
		position: fixed;
		bottom: 200rpx;
		right: 100rpx;
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		background-color: rgba($theme-pink, 0.7);
		font-size: 32rpx;
		font-weight: 900;
		color: $darker;
	}
}
</style>
