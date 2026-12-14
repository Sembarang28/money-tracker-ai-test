const nf = new Intl.NumberFormat('id-ID');
export const rp = (n) => 'Rp' + nf.format(Math.round(n));
export const num = (n) => nf.format(n);
export const todayISO = () => {
	const d = new Date();
	d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
	return d.toISOString().slice(0, 10);
};
export const fmtDate = (s) =>
	new Date(s + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
