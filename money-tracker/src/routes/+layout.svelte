<svelte:head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</svelte:head>

<style>
  :root {
    --primary: #2563eb;
    --danger: #ef4444;
    --success: #22c55e;
    --bg: #f8fafc;
    --card-bg: #ffffff;
    --text: #1e293b;
    --muted: #64748b;
  }
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
    padding: 20px;
  }
  h1 { text-align: center; margin-bottom: 30px; color: var(--primary); }
  h2 { margin-bottom: 20px; font-size: 1.5rem; }
  
  .card {
    background: var(--card-bg);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 20px;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
  }
  
  .balance-card { text-align: center; border-top: 4px solid var(--primary); }
  .balance-label { color: var(--muted); font-size: 14px; text-transform: uppercase; letter-spacing: 1px; }
  .balance-amount { font-size: 48px; font-weight: bold; margin: 10px 0; }
  
  .summary-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 20px; }
  .summary-item { text-align: center; padding: 15px; border-radius: 8px; }
  .income { background: rgba(34, 197, 94, 0.1); }
  .expense { background: rgba(239, 68, 68, 0.1); }
  .summary-label { font-size: 12px; color: var(--muted); text-transform: uppercase; }
  .summary-value { font-size: 24px; font-weight: bold; margin-top: 5px; }
  
  .form-group { margin-bottom: 15px; }
  label { display: block; margin-bottom: 5px; font-weight: 500; color: var(--text); }
  input, select {
    width: 100%;
    padding: 12px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    font-size: 16px;
  }
  input:focus, select:focus { outline: none; border-color: var(--primary); }
  
  .btn-group { display: flex; gap: 10px; margin-top: 15px; }
  button {
    flex: 1;
    padding: 14px;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
  }
  .btn-add { background: var(--primary); color: white; }
  .btn-delete { 
    background: var(--danger); 
    color: white; 
    padding: 8px 16px; 
    font-size: 14px; 
    margin-left: auto;
  }
  
  .transaction-list { list-style: none; }
  .transaction-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #e2e8f0;
  }
  .transaction-item:last-child { border-bottom: none; }
  .tx-info h4 { margin-bottom: 4px; }
  .tx-date { font-size: 13px; color: var(--muted); }
  .tx-amount.income { color: var(--success); }
  .tx-amount.expense { color: var(--danger); }
  
  .empty-state { text-align: center; padding: 40px; color: var(--muted); }
</style>

<slot />
