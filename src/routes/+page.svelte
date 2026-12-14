<script>
	import { store } from '#lib/store.svelte.js';
	import { CATS, icon } from '#lib/categories.js';
	import { rp, num, todayISO, fmtDate } from '#lib/format.js';

	let month = $state(todayISO().slice(0, 7));
	let type = $state('expense');
	let amountText = $state('');
	let category = $state(CATS.expense[0][1]);
	let note = $state('');
	let date = $state(todayISO());

	const rows = $derived(
		store.items
			.filter((t) => t.date.startsWith(month))
			.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
	);
	const sum = (t) => rows.filter((r) => r.type === t).reduce((s, r) => s + r.amount, 0);
	const income = $derived(sum('income'));
	const expense = $derived(sum('expense'));
	const balance = $derived(income - expense);
	const breakdown = $derived(
		Object.entries(
			rows
				.filter((r) => r.type === 'expense')
				.reduce((m, r) => ({ ...m, [r.category]: (m[r.category] ?? 0) + r.amount }), {})
		).sort((a, b) => b[1] - a[1])
	);

	function setType(t) {
		type = t;
		category = CATS[t][0][1];
	}
	function onAmount(e) {
		const d = e.currentTarget.value.replace(/\D/g, '');
		amountText = d ? num(+d) : '';
	}
	function submit(e) {
		e.preventDefault();
		const amount = +amountText.replace(/\D/g, '');
		if (!amount) return;
		store.add({ type, amount, category, note: note.trim(), date });
		month = date.slice(0, 7);
		amountText = '';
		note = '';
	}
	function remove(id) {
		if (confirm('Hapus transaksi ini?')) store.remove(id);
	}
	function exportCsv() {
		const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
		const lines = ['Tanggal,Tipe,Kategori,Catatan,Jumlah (Rp)'].concat(
			[...rows]
				.reverse()
				.map((t) =>
					[t.date, t.type === 'income' ? 'Pemasukan' : 'Pengeluaran', q(t.category), q(t.note), t.amount].join(',')
				)
		);
		const a = document.createElement('a');
		a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv' }));
		a.download = `keuangan-${month}.csv`;
		a.click();
	}
</script>

<svelte:head><title>Catatan Keuangan</title></svelte:head>

<div class="wrap">
	<header>
		<h1>💰 Catatan Keuangan</h1>
		<div class="toolbar">
			<input type="month" bind:value={month} aria-label="Bulan" />
			<button class="ghost" onclick={exportCsv}>Ekspor CSV</button>
		</div>
	</header>

	<section class="grid summary">
		<div class="card stat">
			<div class="label">Saldo</div>
			<div class="value" class:out={balance < 0}>{balance < 0 ? '-' : ''}{rp(Math.abs(balance))}</div>
		</div>
		<div class="card stat"><div class="label">Pemasukan</div><div class="value in">{rp(income)}</div></div>
		<div class="card stat"><div class="label">Pengeluaran</div><div class="value out">{rp(expense)}</div></div>
	</section>

	<div class="grid main">
		<form class="card" onsubmit={submit} autocomplete="off">
			<h2>Tambah transaksi</h2>
			<div class="seg">
				<button type="button" class="exp" class:active={type === 'expense'} onclick={() => setType('expense')}>Pengeluaran</button>
				<button type="button" class="inc" class:active={type === 'income'} onclick={() => setType('income')}>Pemasukan</button>
			</div>
			<label for="amount">Jumlah</label>
			<div class="amount">
				<span>Rp</span>
				<input id="amount" inputmode="numeric" placeholder="0" required value={amountText} oninput={onAmount} />
			</div>
			<label for="category">Kategori</label>
			<select id="category" bind:value={category}>
				{#each CATS[type] as [e, n]}<option value={n}>{e} {n}</option>{/each}
			</select>
			<label for="note">Catatan</label>
			<input id="note" placeholder="mis. makan siang" bind:value={note} />
			<label for="date">Tanggal</label>
			<input id="date" type="date" required bind:value={date} />
			<button class="primary" type="submit">Simpan</button>
		</form>

		<div class="stack">
			<div class="card">
				<h2>Pengeluaran per kategori</h2>
				{#each breakdown as [n, v]}
					<div class="bar">
						<div class="row">
							<span>{icon('expense', n)} {n}</span>
							<span>{rp(v)} · {Math.round((v / expense) * 100)}%</span>
						</div>
						<div class="track"><div class="fill" style="width:{(v / expense) * 100}%"></div></div>
					</div>
				{:else}
					<div class="empty">Belum ada pengeluaran bulan ini.</div>
				{/each}
			</div>

			<div class="card">
				<h2>Riwayat transaksi</h2>
				<ul>
					{#each rows as r (r.id)}
						<li class="tx">
							<div class="dot {r.type === 'income' ? 'inc' : 'exp'}">{icon(r.type, r.category)}</div>
							<div class="info">
								<b>{r.note || r.category}</b>
								<small>{r.category} · {fmtDate(r.date)}</small>
							</div>
							<div class="amt {r.type === 'income' ? 'in' : 'out'}">{r.type === 'income' ? '+' : '-'}{rp(r.amount)}</div>
							<button class="del" onclick={() => remove(r.id)} title="Hapus" aria-label="Hapus transaksi">×</button>
						</li>
					{:else}
						<div class="empty">Belum ada transaksi.</div>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</div>

<style>
	:global(:root) {
		--bg: #f5f6f8; --card: #fff; --text: #1c2230; --muted: #6b7385; --line: #e4e7ee;
		--in: #12805c; --in-bg: #e3f5ee; --out: #c2382e; --out-bg: #fbe9e7; --accent: #2f5bea;
	}
	@media (prefers-color-scheme: dark) {
		:global(:root) {
			--bg: #12151c; --card: #1b1f29; --text: #e8ebf2; --muted: #98a1b5; --line: #2a3040;
			--in: #4cc79b; --in-bg: #17332a; --out: #ff7b70; --out-bg: #3a1f1d; --accent: #7b9bff;
		}
	}
	:global(*) { box-sizing: border-box; }
	:global(body) {
		margin: 0; background: var(--bg); color: var(--text);
		font: 15px/1.5 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
	}
	.wrap { max-width: 920px; margin: 0 auto; padding: 24px 16px 64px; }
	header { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
	h1 { font-size: 22px; margin: 0; }
	h2 { font-size: 15px; margin: 0 0 12px; }
	.card { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 16px; }
	.grid { display: grid; gap: 12px; }
	.summary { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); margin-bottom: 16px; }
	.label { color: var(--muted); font-size: 13px; }
	.value { font-size: 22px; font-weight: 700; font-variant-numeric: tabular-nums; }
	.in { color: var(--in); } .out { color: var(--out); }
	.main { grid-template-columns: minmax(0, 320px) minmax(0, 1fr); align-items: start; }
	@media (max-width: 760px) { .main { grid-template-columns: 1fr; } }
	label { display: block; font-size: 13px; color: var(--muted); margin: 10px 0 4px; }
	input, select, button { font: inherit; color: inherit; }
	input, select { width: 100%; padding: 9px 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); }
	input:focus, select:focus { outline: 2px solid var(--accent); outline-offset: -1px; }
	.seg { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
	.seg button { padding: 9px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg); cursor: pointer; }
	.seg button.active.exp { background: var(--out-bg); border-color: var(--out); color: var(--out); font-weight: 600; }
	.seg button.active.inc { background: var(--in-bg); border-color: var(--in); color: var(--in); font-weight: 600; }
	.amount { position: relative; }
	.amount span { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--muted); }
	.amount input { padding-left: 34px; font-variant-numeric: tabular-nums; }
	.primary { width: 100%; margin-top: 16px; padding: 10px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font-weight: 600; cursor: pointer; }
	.ghost { padding: 8px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--card); cursor: pointer; }
	.toolbar { display: flex; gap: 8px; align-items: center; }
	.toolbar input { width: auto; }
	.stack { display: grid; gap: 12px; }
	ul { list-style: none; margin: 0; padding: 0; }
	.tx { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); }
	.tx:first-child { border-top: 0; }
	.dot { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-size: 16px; flex: none; }
	.dot.inc { background: var(--in-bg); } .dot.exp { background: var(--out-bg); }
	.info { flex: 1; min-width: 0; }
	.info b { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
	.info small { color: var(--muted); }
	.amt { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
	.del { border: 0; background: none; color: var(--muted); cursor: pointer; font-size: 18px; padding: 4px 8px; border-radius: 6px; }
	.del:hover { color: var(--out); background: var(--out-bg); }
	.empty { color: var(--muted); text-align: center; padding: 28px 0; }
	.bar { margin: 8px 0; }
	.row { display: flex; justify-content: space-between; font-size: 13px; }
	.track { height: 8px; background: var(--bg); border-radius: 4px; margin-top: 3px; overflow: hidden; }
	.fill { height: 100%; background: var(--out); border-radius: 4px; }
</style>
