<script>
  // Load transactions from localStorage or empty array
  let transactions = JSON.parse(localStorage.getItem('transactions') || '[]');

  function saveTransaction() {
    const amountInput = document.getElementById('amount').value;
    const descriptionInput = document.getElementById('description').value;
    const dateInput = document.getElementById('date').value;
    
    if (!amountInput || !descriptionInput || !dateInput) {
      alert('Mohon lengkapi semua data!');
      return;
    }

    const amount = parseFloat(amountInput);
    
    if (amount <= 0) {
      alert('Jumlah harus lebih dari 0!');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      amount,
      description: descriptionInput,
      date: dateInput,
      type: amount > 0 ? 'income' : 'expense'
    };

    transactions.unshift(newTransaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    // Clear form - keep date as today
    document.getElementById('amount').value = '';
    document.getElementById('description').value = '';
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
  }

  function deleteTransaction(id) {
    transactions = transactions.filter(tx => tx.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }

  // Calculate totals in Rupiah (IDR)
  const totalIncome = transactions
    .filter(tx => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  const balance = totalIncome - totalExpense;
</script>

<h1>💰 Money Tracker Rupiah (IDR)</h1>

<div class="card balance-card">
  <div class="balance-label">Saldo Sekarang</div>
  <div class="balance-amount" style="color: {balance >= 0 ? 'var(--success)' : 'var(--danger)'}">
    Rp {balance.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
  </div>
  
  <div class="summary-grid">
    <div class="summary-item income">
      <div class="summary-label">Pemasukan</div>
      <div class="summary-value" style="color: var(--success)">
        Rp {totalIncome.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
      </div>
    </div>
    <div class="summary-item expense">
      <div class="summary-label">Pengeluaran</div>
      <div class="summary-value" style="color: var(--danger)">
        Rp {totalExpense.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
      </div>
    </div>
  </div>
</div>

<div class="card">
  <h2>Tambah Transaksi Baru</h2>
  
  <div class="form-group">
    <label>Jumlah (Rp)</label>
    <input 
      id="amount" 
      type="number" 
      placeholder="Contoh: 150000"
      min="0"
      step="1"
    />
  </div>

  <div class="form-group">
    <label>Keterangan</label>
    <input 
      id="description" 
      type="text" 
      placeholder="Contoh: Gaji bulanan, Beli makan siang, dll"
    />
  </div>

  <div class="form-group">
    <label>Tanggal</label>
    <input 
      id="date" 
      type="date" 
    />
  </div>

  <div class="btn-group">
    <button class="btn-add" on:click={saveTransaction}>+ Tambah Transaksi</button>
  </div>
</div>

<div class="card">
  <h2>Riwayat Transaksi</h2>
  
  {#if transactions.length === 0}
    <div class="empty-state">
      <p>Belum ada transaksi. Tambahkan pemasukan atau pengeluaran pertama Anda!</p>
    </div>
  {:else}
    <ul class="transaction-list">
      {#each transactions as tx (tx.id)}
        <li class="transaction-item">
          <div class="tx-info">
            <h4>{tx.description}</h4>
            <div class="tx-date">{tx.date}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 15px;">
            <span class="tx-amount {tx.type}">
              {tx.type === 'income' ? '+' : '-'} 
              Rp {Math.abs(tx.amount).toLocaleString('id-ID', { maximumFractionDigits: 0 })}
            </span>
            <button class="btn-delete" on:click={() => deleteTransaction(tx.id)}>🗑️</button>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  input::placeholder { color: #94a3b8; }
</style>
