// 云对象教程: https://uniapp.dcloud.net.cn/uniCloud/cloud-obj
// jsdoc语法提示教程：https://ask.dcloud.net.cn/docs/#//ask.dcloud.net.cn/article/129
const uniIdCommon = require('uni-id-common')
module.exports = {
	_before: async function () { // 通用预处理器
		this.dbJQL = uniCloud.databaseForJQL({
			clientInfo: this.getClientInfo()
		})
		this.token = this.getUniIdToken()
		console.log('token:', this.token)
		
		if (!this.token) {
		  throw new Error('请先登录')
		}
			
		const uniID = uniIdCommon.createInstance({context: this})
		const result = await uniID.checkToken(this.token)
			
		if (result.code) {
		  throw new Error('登录已过期，请重新登录')
		}
			
		this._id = result.uid
	},
	async addCheck (params) {
		const now = new Date()
		try {
			const res = await this.dbJQL.collection("checkHistory").add({
				picUrl: params.picUrl,
				feeling: params.feeling,
				fitType: params.fitType,
				year: now.getFullYear(),
				month: now.getMonth() + 1,
				day: now.getDate(),
				duration: params.duration
			})
			return res
		} catch (err) {
			throw new Error(err)
		}
	},
	async searchMonthsCheck (year, month) {
		try {
			const res = await this.dbJQL.collection("checkHistory")
			.where({
				year,
				month,
				user_id: this._id
			})
			.field("day, duration")
			.get()
			const total = res.data.reduce((sum, item) => sum + item.duration, 0)
			return [res.data.map(item => item.day), total]
		} catch (err) {
			throw new Error(err)
		}
	},
	async searchDetailCheck (year, month, day) {
		try {
			const res = await this.dbJQL.collection("checkHistory")
			.where({
				year,
				month,
				day,
				user_id: this._id
			})
			.get()
			return res.data
		} catch (err) {
			throw new Error(err)
		}
	},
	async ifTodayChecked () {
		const now = new Date()
		const res = await this.dbJQL.collection("checkHistory")
		.where({
			year: now.getFullYear(),
			month: now.getMonth() + 1,
			day: now.getDate(),
			user_id: this._id
		})
		.field('_id')
		.get()
		return res.data.length > 0
	},
	// 获取打卡列表
	async getChecks ({pageNum, pageSize}) {
		const res = await this.dbJQL.collection("checkHistory")
					.where({user_id: this._id})
					.orderBy("date desc")
					.skip((pageNum - 1) * pageSize)
					.limit(pageSize)
					.get()
		return res.data
	}
}
