export const CATS = {
	expense: [
		['🍜', 'Makanan'], ['🚌', 'Transportasi'], ['🏠', 'Tagihan & Rumah'], ['🛍️', 'Belanja'],
		['🎬', 'Hiburan'], ['💊', 'Kesehatan'], ['📚', 'Pendidikan'], ['📦', 'Lainnya']
	],
	income: [['💼', 'Gaji'], ['🧾', 'Bonus'], ['📈', 'Investasi'], ['🎁', 'Hadiah'], ['📦', 'Lainnya']]
};
export const icon = (type, name) => (CATS[type].find((c) => c[1] === name) ?? ['📦'])[0];
