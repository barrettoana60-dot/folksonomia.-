:root {
  --bg: #0b1020;
  --glass: rgba(255, 255, 255, 0.08);
  --glass-strong: rgba(255, 255, 255, 0.14);
  --stroke: rgba(255, 255, 255, 0.18);
  --text: rgba(255, 255, 255, 0.92);
  --muted: rgba(255, 255, 255, 0.72);
  --subtle: rgba(255, 255, 255, 0.55);
  --blue: #7fb4ff;
  --purple: #c8a4ff;
  --teal: #65ffdd;
  --green: #72ffa1;
  --danger: #ff6b6b;
  --shadow: 0 14px 40px rgba(0, 0, 0, 0.34);
  --radius: 20px;
  --radius-sm: 14px;
  --gap: 18px;
  --font: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: var(--font);
  background: radial-gradient(circle at top, rgba(127, 180, 255, 0.18), transparent 45%),
    radial-gradient(circle at 70% 40%, rgba(200, 164, 255, 0.18), transparent 52%),
    radial-gradient(circle at 30% 70%, rgba(101, 255, 221, 0.12), transparent 55%),
    var(--bg);
  color: var(--text);
  min-height: 100vh;
}

button, input, select, textarea {
  font-family: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

.page-shell {
  position: relative;
  min-height: 100vh;
  padding: 48px 18px;
}

.page-max {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.background::before,
.background::after {
  content: '';
  position: absolute;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  filter: blur(0px);
  opacity: 0.4;
  background: radial-gradient(circle, rgba(127, 180, 255, 0.72), transparent 65%);
  animation: float 12s ease-in-out infinite;
}

.background::after {
  width: 680px;
  height: 680px;
  left: auto;
  right: -220px;
  top: 25%;
  background: radial-gradient(circle, rgba(200, 164, 255, 0.66), transparent 70%);
  animation-delay: -6s;
}

@keyframes float {
  0%,
  100% {
    transform: translate3d(-80px, -80px, 0);
  }
  50% {
    transform: translate3d(80px, 60px, 0);
  }
}

.top-navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap);
  padding: 18px 22px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: var(--shadow);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 18px;
  z-index: 10;
}

.navbar-logo {
  font-weight: 720;
  letter-spacing: 0.02em;
}

.navbar-note {
  font-size: 0.95rem;
  color: var(--subtle);
}

.main-title {
  margin: 0;
  font-size: 2.35rem;
  letter-spacing: -0.03em;
}

.subtitle {
  margin: 0.5rem 0 0;
  max-width: 72ch;
  color: var(--muted);
  line-height: 1.55;
}

.tab-strip {
  display: flex;
  gap: 12px;
}

.tab-button {
  flex: 1;
  padding: 14px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: var(--muted);
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}

.tab-button:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.08);
}

.tab-button-active {
  background: rgba(127, 180, 255, 0.16);
  border-color: rgba(127, 180, 255, 0.35);
  color: var(--text);
}

.glass-card {
  padding: 20px 22px;
  border-radius: var(--radius);
  background: var(--glass);
  border: 1px solid var(--stroke);
  box-shadow: var(--shadow);
  backdrop-filter: blur(16px);
}

.section-card-header {
  display: flex;
  justify-content: space-between;
  gap: var(--gap);
  align-items: flex-start;
  margin-bottom: 18px;
}

.section-title {
  margin: 0;
  font-size: 1.35rem;
  letter-spacing: -0.02em;
}

.section-subtitle {
  margin: 0.3rem 0 0;
  color: var(--subtle);
  max-width: 70ch;
  line-height: 1.5;
}

.section-actions {
  display: flex;
  gap: 10px;
}

.stack-lg {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.field-span-2 {
  grid-column: span 2;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 0.92rem;
  color: var(--muted);
}

.glass-input {
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(5, 10, 24, 0.65);
  padding: 12px 14px;
  color: var(--text);
  font-size: 1rem;
}

.glass-input:focus {
  outline: none;
  border-color: rgba(127, 180, 255, 0.6);
  box-shadow: 0 0 0 3px rgba(127, 180, 255, 0.14);
}

.glass-textarea {
  min-height: 130px;
  resize: vertical;
}

.small-textarea {
  min-height: 96px;
}

.action-button {
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid rgba(127, 180, 255, 0.34);
  background: rgba(127, 180, 255, 0.16);
  color: var(--text);
  font-weight: 650;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}

.action-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.action-button:hover:not(:disabled) {
  transform: translateY(-1px);
  background: rgba(127, 180, 255, 0.22);
}

.ghost-button {
  padding: 10px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: var(--muted);
  cursor: pointer;
}

.ghost-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.danger-link {
  border: none;
  background: transparent;
  color: var(--danger);
  cursor: pointer;
}

.gate-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.inline-note {
  color: var(--subtle);
  font-size: 0.95rem;
}

.info-inline {
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(101, 255, 221, 0.12);
  border: 1px solid rgba(101, 255, 221, 0.2);
  color: var(--text);
}

.error-inline {
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid rgba(255, 107, 107, 0.18);
  color: var(--text);
}

.loading-line {
  color: var(--subtle);
  padding: 6px 0;
}

.questionnaire-shell {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.toolbar-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
}

.counter-line {
  margin-top: 14px;
  color: var(--muted);
}

.works-grid {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.work-card {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius);
  border: 1px solid rgba(255, 255, 255, 0.12);
  overflow: hidden;
  box-shadow: var(--shadow);
}

.work-image-wrap {
  position: relative;
  height: 100%;
  min-height: 260px;
  background: rgba(0, 0, 0, 0.35);
}

.work-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.work-content {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.work-id {
  color: var(--subtle);
  font-size: 0.92rem;
}

.work-title {
  margin: 0.25rem 0 0;
  font-size: 1.55rem;
  letter-spacing: -0.02em;
}

.work-meta {
  color: var(--muted);
  font-size: 0.95rem;
}

.work-description {
  margin: 0;
  line-height: 1.55;
  color: var(--muted);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.07);
  font-size: 0.92rem;
}

.tag-blue {
  border-color: rgba(127, 180, 255, 0.25);
  background: rgba(127, 180, 255, 0.12);
}

.tag-neutral {
  border-color: rgba(255, 255, 255, 0.14);
}

.tag-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 10px;
}

.tag-suggestion-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-chip {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: var(--muted);
  cursor: pointer;
}

.suggestion-chip:hover {
  background: rgba(255, 255, 255, 0.12);
}

.tag-form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
}

.metric-card {
  padding: 16px 18px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
}

.metric-label {
  font-size: 0.9rem;
  color: var(--subtle);
}

.metric-value {
  font-size: 1.65rem;
  font-weight: 700;
  margin-top: 8px;
}

.metric-helper {
  margin-top: 6px;
  color: var(--muted);
  font-size: 0.92rem;
}

.metric-blue {
  border-color: rgba(127, 180, 255, 0.22);
}

.metric-purple {
  border-color: rgba(200, 164, 255, 0.22);
}

.metric-teal {
  border-color: rgba(101, 255, 221, 0.22);
}

.metric-green {
  border-color: rgba(114, 255, 161, 0.22);
}

.admin-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.admin-tab {
  padding: 10px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: var(--muted);
  cursor: pointer;
}

.admin-tab-active {
  border-color: rgba(101, 255, 221, 0.26);
  background: rgba(101, 255, 221, 0.12);
  color: var(--text);
}

.table-wrap {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.92rem;
  vertical-align: top;
}

.table th {
  color: var(--subtle);
  font-weight: 650;
}

.pill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
}

.pill {
  text-align: left;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pill:hover {
  background: rgba(255, 255, 255, 0.1);
}

.pill-title {
  font-weight: 650;
}

.pill-meta {
  color: var(--subtle);
  font-size: 0.9rem;
}

.not-found-panel {
  padding: 28px 30px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: var(--shadow);
}

.center-row {
  display: flex;
  justify-content: center;
  margin-top: 18px;
}

.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(5, 10, 24, 0.86);
  color: var(--text);
  box-shadow: var(--shadow);
  z-index: 20;
}

.error-box {
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--muted);
  overflow-x: auto;
}

@media (max-width: 860px) {
  .work-card {
    grid-template-columns: 1fr;
  }
  .top-navbar {
    flex-direction: column;
    align-items: flex-start;
  }
}
