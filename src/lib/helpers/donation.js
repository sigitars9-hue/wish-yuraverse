// Donasi Yuraverse hanya melalui Trakteer.
export const TRAKTEER_URL = 'https://trakteer.id/gachaverse.id';

export const formatNumber = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// Daftar supporter eksternal sudah dihapus; tetap diekspor agar import lama tidak error.
export const supporterList = async () => [];
