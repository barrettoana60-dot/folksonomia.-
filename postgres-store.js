'use client';

import { useEffect, useMemo, useState } from 'react';
import SectionCard from '@/components/common/SectionCard';
import MetricGrid from '@/components/common/MetricGrid';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminSnapshot from '@/components/admin/AdminSnapshot';
import AdminValidations from '@/components/admin/AdminValidations';
import AdminWorksManager from '@/components/admin/AdminWorksManager';

const tabs = [
  { id: 'overview', label: 'Visão Geral' },
  { id: 'validations', label: 'Validações' },
  { id: 'works', label: 'Obras' }
];

export default function AdminPanel({ mode, onRefresh }) {
  const [session, setSession] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [snapshot, setSnapshot] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const metrics = useMemo(() => {
    if (!snapshot?.analytics?.metrics) return [];
    const value = snapshot.analytics.metrics;
    return [
      { label: 'Total de Tags', value: value.totalTags, helper: 'Marcações cadastradas', tone: 'blue' },
      { label: 'Tags únicas', value: value.uniqueTagsCount, helper: 'Vocabulário social', tone: 'purple' },
      { label: 'Participantes', value: value.participantsCount, helper: 'Questionários registrados', tone: 'teal' },
      { label: 'Obras com tags', value: value.worksWithTags, helper: `Total de obras: ${value.totalWorks}`, tone: 'green' }
    ];
  }, [snapshot]);

  async function loadSnapshot() {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/snapshot', { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha ao carregar painel admin.');
      setSnapshot(payload);
    } catch (err) {
      setError(err.message || 'Não foi possível carregar os dados do painel.');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!session) return;
    loadSnapshot();
  }, [session]);

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setSession(null);
  }

  if (!session) {
    return <AdminLogin onLoggedIn={setSession} />;
  }

  return (
    <div className="stack-lg">
      <SectionCard title="Administração" subtitle={`Modo de armazenamento: ${mode}`} actions={<button type="button" className="ghost-button" onClick={handleLogout}>Sair</button>}>
        <div className="admin-tabs">
          {tabs.map((tab) => (
            <button key={tab.id} type="button" className={tab.id === activeTab ? 'admin-tab admin-tab-active' : 'admin-tab'} onClick={() => setActiveTab(tab.id)}>
              {tab.label}
            </button>
          ))}
          <button type="button" className="ghost-button" onClick={() => { loadSnapshot(); onRefresh(); }} disabled={busy}>Atualizar</button>
        </div>
        {error ? <div className="error-inline">{error}</div> : null}
        {busy && !snapshot ? <div className="loading-line">Carregando painel...</div> : null}
      </SectionCard>

      {snapshot ? (
        <>
          {activeTab === 'overview' ? (
            <>
              <MetricGrid items={metrics} />
              <AdminSnapshot snapshot={snapshot} />
            </>
          ) : null}
          {activeTab === 'validations' ? <AdminValidations snapshot={snapshot} onSaved={loadSnapshot} /> : null}
          {activeTab === 'works' ? <AdminWorksManager snapshot={snapshot} onSaved={loadSnapshot} /> : null}
        </>
      ) : null}
    </div>
  );
}
