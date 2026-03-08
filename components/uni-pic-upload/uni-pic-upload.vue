<template>
	<view class="uploader">
		<view class="box add flex" v-if="picture.length === 0" @click="selectPic">
			+
		</view>
		<view class="box" v-for="item in picture" :key="item">
			<image class="image" :src="item.temp" mode="aspectFill"></image>
			<view class="mask flex" v-if="item.status === 1">
				{{item.progress}}%
			</view>
			<view class="delete flex" v-if="item.status === 2" @click="handleDelete">×</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref } from 'vue';
import dayjs from 'dayjs'

const props = defineProps({
	modelValue: {
		type: String,
		default: ''
	}
})
const emit = defineEmits(['update:modelValue'])
const url = computed({
	get () {
		return props.modelValue
	},
	set (val) {
		emit('update:modelValue', val)
	}
})

const picture = ref([])
const uploadFileObj = uniCloud.importObject("uploadFileObj")

const cloudHttps = (str) => {
    return str.replace("cloud://", "https://")
    .replace(str.split("l")[2], str.split("/")[2] + ".normal.cloudstatic.cn")
}

async function selectPic () {
	const file = await uni.chooseImage({
		count: 1
	})
	// #ifdef MP-WEIXIN
	picture.value = file.tempFilePaths.map(item => {
		const ext = item.substring(item.lastIndexOf('.') + 1)
		return {
			temp: item, 
			status: 0,
			progress: 0,
			ext,
		}
	})
	// #endif
	// #ifdef H5
	picture.value = file.tempFiles.map(item => {
		const mime = item.type
		const ext = mime.split('/')[1]
		return {
			temp: item.path, 
			status: 0,
			progress: 0,
			ext,
		}
	})
	// #endif
	const filename = dayjs().format("YYYYMMDD") + '/' + Date.now() + Math.random().toString(36).substring(2, 7) + '.' + picture.value[0].ext
	picture.value[0].status = 1
	const cloud = await uniCloud.uploadFile({
		filePath: picture.value[0].temp,
		cloudPath: filename,
		onUploadProgress: processEvent => {
			picture.value[0].progress = Math.round((processEvent.loaded * 100) / processEvent.total)
		}
	})
	picture.value[0].status = 2
	picture.value[0].fileID = cloud.fileID
	url.value = cloudHttps(cloud.fileID)
}
async function handleDelete () {
	uploadFileObj.delete([picture.value[0].fileID])
	picture.value = []
	url.value = ''
}

</script>

<style lang="scss" scoped>
.uploader {
	.box {
		position: relative;
		height: 180rpx;
		width: 180rpx;
		background-color: $basic-deep;
		color: $theme-pink;
		font-size: 60rpx;
		font-weight: 700;
		.image {
			width: 100%;
			height: 100%;
		}
		.mask {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, 0.5);
			font-size: 32rpx;
			font-weight: 600;
		}
		.delete {
			position: absolute;
			top: 10rpx;
			right: 10rpx;
			height: 40rpx;
			width: 40rpx;
			border-radius: 50%;
			background-color: rgba(255, 255, 255, 0.7);
			color: $darkest;
			font-size: 30rpx;
			font-weight: 700;
		}
	}
}
</style>