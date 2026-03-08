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
	async getUserInfo () {
		const res = await this.dbJQL.collection("uni-id-users")
		.doc(this._id)
		.field("nickname, avatar_file.url")
		.get()
		const resCheck = await this.dbJQL.collection("checkHistory")
						.where({user_id: this._id})
						.get()
		
		return {
			...res.data[0],
			count: resCheck.data.length
		}
	}
}
