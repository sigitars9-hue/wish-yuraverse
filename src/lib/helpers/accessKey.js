import { proUser, showAd } from '$lib/store/app-stores';

// Yuraverse tidak memakai iklan maupun access key.
// Modul ini dipertahankan sebagai stub agar import lama tetap berjalan.
const adKey = {
	clear() {},
	async checkLocal() {
		return { validity: false };
	},
	async initialLoad() {
		return { validity: false, storedKey: null, status: 'ok' };
	},
	async verify() {
		return { validity: false, msg: 'invalidKey' };
	}
};

const verifyKey = async () => {
	proUser.set(false);
	showAd.set(false);
};

export { adKey, verifyKey };
