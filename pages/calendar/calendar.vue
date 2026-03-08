<template>
	<uni-custom-nav></uni-custom-nav>
	<view class="layout">
		<view class="top-safe" :style="{height: getNavBarHeight() + 'px'}"></view>
		<view class="content flex">
			<view class="date flex">
				<view class="left flex" @click="prevMonth"><i class="iconfont icon-left"></i></view>
				<picker mode="date" :value="`${selectedYear}-${selectedMonth}`" fields="month" @change="handleTimePickerChange">
					<view class="select">
						{{selectedYear}}年{{selectedMonth}}月
					</view>
				</picker>
				<view class="right flex" @click="nextMonth"><i class="iconfont icon-right"></i></view>
			</view>
			<view class="calendar">
				<view class="weekday flex" v-for="(item, index) in weekList" :key="item" :class="{active: index === todaysWeekday && selectedMonth === todaysMonth && selectedYear === todaysYear}">{{item}}</view>
				<view class="day flex" @click="checkedDays.includes(item) && item ? handleOpenCheckDetail(selectedYear, selectedMonth, item) : null" v-for="item in dayList" :key="item" :class="{active: item === todaysDate && selectedMonth === todaysMonth && selectedYear === todaysYear, checked: checkedDays.includes(item) && item !== todaysDate}">{{item}}</view>
			</view>
			<view class="slogan">
				您本月坚持运动了<text class="hour">{{(total / 60).toFixed(1)}}</text>小时
			</view>
		</view>
		<view class="bottom-safe"></view>
	</view>
	<uni-popup v-if="checkDetail" ref="showCheckPopup" type="center">
		<uni-showCheck :detail="checkDetail"></uni-showCheck>
	</uni-popup>
	<uni-custom-tabber activeUrl="pages/calendar/calendar" @refresh="handleRefresh"></uni-custom-tabber>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { getNavBarHeight } from '../../utils/safe-height';
import { checkLogin } from '../../utils/checkLogin';
import { onShow } from '@dcloudio/uni-app'

const checkingObj = uniCloud.importObject("checkingObj")

const total = ref(0)

// 当天时间信息
const today = new Date()
const todaysWeekday = today.getDay()
const todaysDate = today.getDate()
const todaysYear = today.getFullYear()
const todaysMonth = today.getMonth() + 1

// 选择年月
const selectedYear = ref(todaysYear)
const selectedMonth = ref(todaysMonth)

const showCheckPopup = ref(null)
const checkDetail = ref({})

// 切换月份
function prevMonth () {
	if (selectedMonth.value === 1) {
		selectedMonth.value = 12
		selectedYear.value --
	} else {
		selectedMonth.value --
	}
}
function nextMonth () {
	if (selectedMonth.value === 12) {
		selectedMonth.value = 1
		selectedYear.value ++
	} else {
		selectedMonth.value ++
	}
}

function handleTimePickerChange (e) {
	const timePick = e.detail.value.split('-')
	selectedYear.value = Number(timePick[0])
	selectedMonth.value = Number(timePick[1])
}

async function handleOpenCheckDetail (year, month, day) {
	try {
		const res = await checkingObj.searchDetailCheck(year, month, day)
		checkDetail.value = res[0]
		showCheckPopup.value.open()
	} catch(err) {
		console.log(err)
	}
}

const weekList = ['日', '一', '二', '三', '四', '五', '六']
const dayList = computed(() => {
	const year = selectedYear.value
	const month = selectedMonth.value
	const firstDayWeek = new Date(year, month - 1, 1).getDay()
	const daysInMonth = new Date(year, month, 0).getDate()
	const empty = new Array(firstDayWeek).fill(null)
	const days = Array.from({length: daysInMonth}, (_, i) => i + 1)
	return [...empty, ...days]
})
const checkedDays = ref([])

async function handleRefresh () {
	try {
		const res = await checkingObj.searchMonthsCheck(selectedYear.value, selectedMonth.value)
		checkedDays.value = res[0]
		total.value = res[1]
	} catch (err) {
		console.log(err)
	}
}
watch(
	() => [selectedYear.value, selectedMonth.value],
	async ([newY, newM]) => {
		try {
			const res = await checkingObj.searchMonthsCheck(newY, newM)
			checkedDays.value = res[0]
			total.value = res[1]
		} catch (err) {
			console.log(err)
		}
	},
	{ immediate: true }
)
onShow(() => {
	if (!checkLogin()) return 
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
		position: relative;
		padding: 40rpx;
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: start;
		gap: 60rpx;
		.date {
			width: 390rpx;
			height: 40px;
			color: $darker;
			font-size: 32rpx;
			justify-content: space-between;
			i {
				font-size: 40rpx;
			}
			.select {
				font-weight: 600;
			}
		}
		.calendar {
			width: 660rpx;
			height: fit-content;
			background-color: $light;
			border-radius: 20rpx;
			display: grid;
			grid-template-columns: repeat(7, 1fr);
			gap: 10rpx;
			padding: 10rpx;
			font-size: 32rpx;
			color: $darker;
			font-weight: 700;
			.weekday, .day {
				aspect-ratio: 1 / 1;
				border-radius: 10rpx;
				&.active {
					background-color: $theme-purple !important;
				}
			}
			.day.active {
				border-radius: 50% !important;
			}
			.day.checked {
				background-color: $theme-pink;
				border-radius: 50%;
			}
		}
		.slogan {
			position: absolute;
			bottom: 300rpx;
			right: 40rpx;
			width: fit-content;
			height: fit-content;
			display: flex;
			gap: 10rpx;
			align-items: flex-end;
			font-size: 32rpx;
			line-height: 32rpx;
			font-weight: 600;
			color: $dark;
			.hour {
				letter-spacing: 3%;
				line-height: 90rpx;
				font-size: 128rpx;
				font-weight: 900;
				color: $darkest;
			}
		}
	}
}
</style>
