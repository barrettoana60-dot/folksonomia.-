'use client';

import { useState } from 'react';
import SectionCard from '@/components/common/SectionCard';

export default function AdminLogin({ onLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setFeedback('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Credenciais inválidas.');
      onLoggedIn(payload);
    } catch (error) {
      setFeedback(error.message || 'Falha ao autenticar.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <SectionCard title="Área Administrativa" subtitle="Informe suas credenciais para acessar o painel.">
      <form className="form-grid" onSubmit={submit}>
        <div className="field-group">
          <label className="field-label" htmlFor="admin-user">Usuário</label>
          <input id="admin-user" className="glass-input" value={username} onChange={(event) => setUsername(event.target.value)} />
        </div>
        <div className="field-group">
          <label className="field-label" htmlFor="admin-pass">Senha</label>
          <input id="admin-pass" type="password" className="glass-input" value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>
        <div className="field-span-2 gate-footer">
          <button type="submit" className="action-button" disabled={busy || !username || !password}>{busy ? 'Entrando...' : 'Entrar'}</button>
        </div>
        {feedback ? <div className="error-inline field-span-2">{feedback}</div> : null}
      </form>
      <div className="inline-note">Dica: use as variáveis ADMIN_USERNAME e ADMIN_PASSWORD em produção.</div>
    </SectionCard>
  );
}
