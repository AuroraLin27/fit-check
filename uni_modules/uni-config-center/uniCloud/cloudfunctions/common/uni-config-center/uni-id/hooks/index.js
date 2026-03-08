function beforeRegister({
	userRecord,
	clientInfo
} = {}) {
	if (!userRecord.nickname) {
		userRecord.nickname = '匿名' + Math.random().toString(36).substring(2, 7)
	}
	if (!userRecord.avatar_file) {
		userRecord.avatar_file = {
			url: "https://mp-f4d83ba2-eb1d-4ea9-a29a-866cbba70d0b.cdn.bspapp.com/d9f2a63008fb8beb9df0fc8c7aa080a7.jpg"
		}
	}
	return userRecord
}

module.exports = {
	beforeRegister
}