<template>
	<view class="layout flex">
		<view class="top-safe" :style="{height: getNavBarHeight() + 'px'}"></view>
		<view class="content flex">
			<view class="inform flex">
				<view class="personal flex">
					<view class="text flex">
						<view class="name flex">
							{{userInfo.nickname}}
						</view>
						<view class="slogan flex">
							您已坚持打卡<view class="number">{{userInfo.count}}</view>天
						</view>
					</view>
					<view class="avatar">
						<image :src="userInfo.avatar_file.url"></image>
					</view>
				</view>

				<view class="detailItem">
					<i class="iconfont mark icon-geren"></i>
					<text>修改个人资料</text>
					<i class="iconfont icon-right more"></i>
					<button @click="handleOpenEditInform" class="but"></button>
				</view>
				<view class="detailItem">
					<i class="iconfont mark icon-daka"></i>
					<text>我的全部打卡</text>
					<i class="iconfont icon-right more"></i>
					<button @click="handleOpenAllChecks" class="but"></button>
				</view>
				<view class="detailItem">
					<i class="iconfont mark icon-kefu"></i>
					<text>联系客服</text>
					<i class="iconfont icon-right more"></i>
					<button open-type="contact" class="but"></button>
				</view>
			</view>
		</view>
		<view class="bottom-safe"></view>
	</view>
	<uni-custom-tabber activeUrl="pages/user/user"></uni-custom-tabber>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		getNavBarHeight
	} from '../../utils/safe-height';
	import {
		currentUserInfo
	} from '../../utils/current-user';
	import {
		onShow
	} from '@dcloudio/uni-app'
	import { checkLogin } from '../../utils/checkLogin';

	const userObj = uniCloud.importObject("userObj")
	const userInfo = ref({})
	
	function handleOpenEditInform () {
		uni.navigateTo({
			url: "/uni_modules/uni-id-pages/pages/userinfo/userinfo"
		})
	}
	function handleOpenAllChecks () {
		uni.navigateTo({
			url: "/pages/allChecks/allChecks"
		})
	}
	onShow(async () => {
		if (!checkLogin()) return
		if (uni.getStorageSync("uni-id-pages-userInfo") === null || uni.getStorageSync("uni-id-pages-userInfo")._id !== currentUserInfo.uid) {
			const res = await userObj.getUserInfo()
			userInfo.value = res
			uni.setStorageSync("userInfo", userInfo.value)
		} else {
			userInfo.value = uni.getStorageSync("uni-id-pages-userInfo")
		}
	})
</script>

<style lang="scss" scoped>
	.layout {
		width: 100%;
		height: 100vh;
		background-color: $basic;
		display: flex;
		flex-direction: column;

		.content {
			width: 100%;
			flex: 1;
			padding: 40rpx 20rpx;
			margin-bottom: 150rpx;

			.inform {
				position: relative;
				width: 100%;
				height: 560rpx;
				border-radius: 55rpx;
				background-color: $basic-deep;
				padding: 160rpx 20rpx 60rpx;
				flex-direction: column;
				gap: 50rpx;

				.personal {
					position: absolute;
					top: 0;
					right: 30rpx;
					transform: translateY(-50%);
					width: fit-content;
					height: 180rpx;
					gap: 30rpx;

					.text {
						height: 100%;
						width: fit-content;
						flex-direction: column;
						align-items: end;

						.name,
						.slogan {
							height: 50%;
							text-align: end;
							font-size: 32rpx;
							font-weight: 500;
							color: $light;
							align-items: end;

							.number {
								color: $theme-pink;
								font-weight: 700;
							}
						}

						.name {
							font-size: 36rpx;
							font-weight: 700;
							color: $darker;
						}
					}

					.avatar {
						height: 180rpx;
						width: 180rpx;
						border-radius: 50%;
						overflow: hidden;

						image {
							height: 100%;
							width: 100%;
						}
					}
				}

				.detailItem {
					position: relative;
					width: 100%;
					padding: 5rpx 20rpx;
					flex: 1;
					background: rgba(255, 255, 255, 0.6);
					border-radius: 20rpx;
					display: flex;
					align-items: center;
					color: $darker;

					.mark {
						font-size: 38rpx;
					}

					text {
						flex: 1;
						margin-left: 30rpx;
						font-size: 30rpx;
						font-weight: 500;
					}

					.more {
						justify-self: flex-end;
					}

					.but {
						position: absolute;
						top: 0;
						left: 0;
						width: 100%;
						height: 100%;
						opacity: 0;
					}
				}
			}

		}
	}
</style>