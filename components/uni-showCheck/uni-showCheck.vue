<template>
	<view class="checkDetailPopup flex">
		<view class="date">
			{{dayjs(detail.date).format('YYYY年MM月DD日 HH:mm')}}
		</view>
		<view class="pic">
			<image class="image" :src="detail.picUrl" mode="aspectFill" @click="handlePreview"></image>
		</view>
		<view class="checkItem">
			<text class="title">感受：</text><text class="item">{{detail.feeling}}</text> 
		</view>
		<view class="checkItem">
			<text class="title">运动时间：</text><text class="item">{{Math.floor(detail.duration / 60)}}小时{{detail.duration % 60}}分钟</text>
		</view>
		<view class="checkItem">
			<text class="title">运动类型：</text><text class="item">{{detail?.fitType?.map(item => fitType[item].label).join(', ')}}</text>
		</view>
		<!-- <button class="share flex" @click="handleShareCheck">生成图片</button>
		<canvas
		 canvas-id="shareCanvas"
		 type="2d"
		 style="width: 400px; height: 500px; position: absolute; top: 0; left: 0; opacity: 0;"></canvas> -->
	</view>
</template>

<script setup>
import dayjs from 'dayjs'
import { ref } from 'vue';
import { onShareAppMessage } from '@dcloudio/uni-app'
const props = defineProps({
	detail: {
	    type: Object,
	    default: () => ({
	      date: '',
	      picUrl: '',
	      feeling: '',
	      duration: 0,
	      fitType: []
	    })
	  }
})
const shareCheckPoster = ref('')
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
function drawImageCover (ctx, img, x, y, w, h) {
	return new Promise((resolve, reject) => {
		uni.getImageInfo({
			src: img,
			success: info => {
				console.log('进行第二步：图片裁剪')
				const imgWidth = info.width
				const imgHeight = info.height
				const targetRatio = w / h
				const imgRatio = imgWidth / imgHeight
				let sx, sy, sw, sh
				if (imgRatio > targetRatio) {
					sh = imgHeight
					sw = targetRatio * sh
					sx = (imgWidth - sw) / 2
					sy = 0
				} else {
					sw = imgWidth
					sh = sw / targetRatio
					sx = 0
					sy = (imgHeight - sh) / 2
				}
				ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
				console.log('进行第三步：画上图片')
				resolve()
			},
			fail: err => {
				console.log(err)
			}
		})
	})
}
async function handleGeneratePic () {
	const ctx = uni.createCanvasContext("shareCanvas")
	ctx.setFillStyle("#D8F0F2")
	ctx.fillRect(0, 0, 400, 500)
	console.log('进行第一步：画布填色')
	await drawImageCover(
		ctx,
		props.detail.picUrl,
		20, 20,
		360, 360
	)
	ctx.setFillStyle("#5a5158")
	ctx.setFontSize(20)
	ctx.fillText(`打卡时间：${dayjs(props.detail.date).format('YYYY年MM月DD日 HH:mm')}`, 20, 390)
	ctx.fillText(`运动时间：${Math.floor(props.detail.duration / 60)}小时${props.detail.duration % 60}分钟`, 20, 417)
	ctx.fillText(`运动类型：${props.detail.fitType.map(item => fitType.value[item].label).join(', ')}`, 20, 444)
	ctx.draw(false, () => {
		uni.canvasToTempFilePath({
			canvasId: "shareCanvas",
			success: res => {
				shareCheckPoster.value = res.tempFilePath
				console.log(shareCheckPoster.value)
			},
			fail: err => {
				console.log(err)
			}
		})
	})
}
async function handleShareCheck () {
	await handleGeneratePic()
}
function handlePreview () {
	uni.previewImage({
		urls: [props.detail.picUrl]
	})
}
</script>

<style lang="scss" scoped>
.checkDetailPopup {
	position: relative;
	width: 700rpx;
	height: fit-content;
	padding: 20rpx;
	border-radius: 20rpx;
	background-color: $theme-purple;
	flex-direction: column;
	align-items: flex-start;
	gap: 30rpx;
	.date {
		font-size: 36rpx;
		font-weight: 700;
		color: $darkest;
	}
	.pic {
		width: 100%;
		aspect-ratio: 1 / 1;
		.image {
			width: 100%;
			height: 100%;
		}
	}
	.checkItem {
		display: flex;
		font-size: 32rpx;
		.title {
			font-weight: 600;
			color: $darker;
		}
		.item {
			font-weight: 400;
			color: $dark;
		}
	}
	.share {
		position: absolute;
		top: 20rpx;
		right: 20rpx;
		height: 60rpx;
		font-size: 32rpx;
		font-weight: 600;
		color: $darker;
		background-color: $theme-pink;
	}
}
</style>