<template>
	<view class="checkPopup flex">
		<view class="title flex">填写打卡</view>
		<scroll-view class="form flex">
			<view class="formItem">
				<view class="title">
					选择照片
				</view>
				<view class="content">
					<uni-pic-upload v-model="picUrl"></uni-pic-upload>
				</view>
			</view>
			<view class="formItem">
				<view class="title">
					记录你的感受
				</view>
				<view class="content">
					<textarea class="textarea" placeholder="在这里记录你的感受吧..." v-model="feeling" maxlength="100"/>
					<view class="limit">{{feeling.length}}/100</view>
				</view>
			</view>
			<view class="formItem">
				<view class="title">
					时长
				</view>
				<view class="content">
					<picker mode="multiSelector" :value="timeSelect" :range="timeSelectList" @change="handleTimePickerChange">
						<view class="pill">
							<view class="time flex">
								{{timeSelectList[0][timeSelect[0]]}}
							</view>
							<view class="text flex">
								时
							</view>
							<view class="time flex">
								{{timeSelectList[1][timeSelect[1]]}}
							</view>
							<view class="text flex">
								分
							</view>
						</view>
					</picker>
				</view>
			</view>
			<view class="formItem">
				<view class="title">
					锻炼类型
				</view>
				<view class="content">
					<checkbox-group class="checkbox-group" @change="handleFitTypeChange">
						<label v-for="item in fitType" :key="item.value">
							<checkbox class="checkbox" border-color="#F0F2D8" active-background-color="#D8F0F2" :value="item.value">{{item.label}}</checkbox>
						</label>
					</checkbox-group>
				</view>
			</view>
		</scroll-view>
		<view class="bottom flex">
			<view class="button flex" hover-class="click" @click="handleSubmit">提交打卡</view>
		</view>
		<view class="bottom-safe"></view>
	</view>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['close', 'refresh'])
const checkingObj = uniCloud.importObject("checkingObj")

// 照片
const picUrl = ref('')

// 感受
const feeling = ref('')

// 时长选择
const timeSelectList = ref([
	[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
	[0, 10, 20, 30, 40, 50]
])
const timeSelect = ref([1, 0])

// 锻炼类型选择
const fitTypeSelect = ref([])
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

function handleTimePickerChange (e) {
	timeSelect.value = e.detail.value
}
function handleFitTypeChange (e) {
	fitTypeSelect.value = e.detail.value
}
function beforeSubmit () {
	if (picUrl.value === '') {
		uni.showToast({
			title: "请选择打卡图片",
			icon: "none"
		})
		return
	}
	if (fitTypeSelect.value.length === 0) {
		uni.showToast({
			title: "请选择锻炼类型",
			icon: "none"
		})
		return 
	}
}
async function handleSubmit () {
	beforeSubmit()
	const hours = timeSelectList.value[0][timeSelect.value[0]]
	const minutes = timeSelectList.value[1][timeSelect.value[1]]
	const duration = hours * 60 + minutes
	const params = {
		picUrl: picUrl.value,
		feeling: feeling.value,
		fitType: fitTypeSelect.value,
		duration
	}
	uni.showLoading({
		title: "上传打卡中...",
		mask: true
	})
	try {
		const res = await checkingObj.addCheck(params)
		uni.showToast({
			title: "打卡成功！",
			icon: "none"
		})
		emit('refresh')
		emit('close')
	} catch (err) {
		uni.showToast({
			title: "上传失败，请重新再试",
			icon: 'none'
		})
	} finally {
		uni.hideLoading()
	}
}
</script>

<style lang="scss" scoped>
.checkPopup {
	width: 100%;
	height: 80vh;
	background-color: $darker;
	border-radius: 70rpx 70rpx 0 0;
	flex-direction: column;
	gap: 10rpx;
	.title,
	.form,
	.bottom {
		width: 100%;
	}
	.title {
		font-size: 32rpx;
		font-weight: 700;
		color: $light;
		padding: 20rpx 0;
	}
	.form {
		flex: 1;
		flex-direction: column;
		.formItem {
			padding: 5rpx 50rpx;
			.title {
				color: $theme-blue;
			}
			.content {
				position: relative;
				.textarea {
					background-color: #fff;
					border-radius: 10rpx;
					height: 240rpx;
					width: 100%;
					padding: 10rpx;
				}
				.limit {
					position: absolute;
					bottom: 10rpx;
					right: 10rpx;
					color: $basic-deep;
					font-size: 22rpx;
				}
				.pill {
					height: 40px;
					width: 280rpx;
					background-color: #fff;
					border-radius: 10rpx;
					overflow: hidden;
					display: grid;
					grid-template-columns: repeat(4, 1fr);
					font-size: 32rpx;
					font-weight: 400;
					color: $darker;
					.text {
						font-weight: 600;
						background-color: $theme-pink;
					}
				}
				.checkbox-group {
					display: flex;
					gap: 50rpx;
					.checkbox {
						font-size: 32rpx;
						font-weight: 600;
						color: $light;
					}
				}
			}
		}
	}
	.bottom {
		height: 110rpx;
		padding: 15rpx 0 0 5rpx;
		.button {
			height: 100%;
			width: 620rpx;
			border-radius: 10rpx;
			background-color: $theme-purple;
			color: $darkest;
			font-size: 32rpx;
			font-weight: 700;
			&.click {
				background-color: $theme-blue;
			}
		}
	}
}
</style>