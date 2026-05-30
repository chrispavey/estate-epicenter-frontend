@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --gold: #d4a916;
  --gold-light: #e6c43e;
  --gold-dark: #b88a0f;
  --dark-bg: #0e0f1a;
  --dark-card: #1a1c2e;
  --dark-border: #2d3049;
  --dark-hover: #252842;
}

* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html, body {
  max-width: 100vw;
  overflow-x: hidden;
  background-color: var(--dark-bg);
  color: #e1e2e6;
}

body {
  font-family: 'Inter', system-ui, sans-serif;
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: var(--dark-card); }
::-webkit-scrollbar-thumb { background: var(--dark-border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--gold-dark); }

/* Gold gradient text */
.gold-text {
  background: linear-gradient(135deg, #d4a916 0%, #e6c43e 50%, #b88a0f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Card glass effect */
.glass-card {
  background: rgba(26, 28, 46, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(212, 169, 22, 0.1);
}

/* Gold border glow */
.gold-glow {
  box-shadow: 0 0 20px rgba(212, 169, 22, 0.15);
}

/* Input styles */
.dark-input {
  background: rgba(14, 15, 26, 0.8);
  border: 1px solid #2d3049;
  color: #e1e2e6;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.dark-input:focus {
  outline: none;
  border-color: #d4a916;
  box-shadow: 0 0 0 2px rgba(212, 169, 22, 0.1);
}

/* Sidebar */
.sidebar-item {
  transition: all 0.15s ease;
}
.sidebar-item:hover {
  background: rgba(212, 169, 22, 0.05);
  color: #d4a916;
}
.sidebar-item.active {
  background: rgba(212, 169, 22, 0.1);
  color: #d4a916;
  border-right: 2px solid #d4a916;
}

/* Stat card */
.stat-card {
  background: linear-gradient(135deg, #1a1c2e 0%, #0e0f1a 100%);
  border: 1px solid #2d3049;
  transition: border-color 0.2s, transform 0.2s;
}
.stat-card:hover {
  border-color: rgba(212, 169, 22, 0.3);
  transform: translateY(-2px);
}

/* Table */
.data-table th {
  background: #0e0f1a;
  color: #d4a916;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 12px 16px;
  border-bottom: 1px solid #2d3049;
}
.data-table td {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(45, 48, 73, 0.5);
  font-size: 14px;
}
.data-table tr:hover td {
  background: rgba(212, 169, 22, 0.03);
}

@layer utilities {
  .text-balance { text-wrap: balance; }
}
