'use client';

import { useMemo, useState } from 'react';
import SectionCard from '@/components/common/SectionCard';
import { ENTITY_TYPES } from '@/lib/constants';

export default function AdminValidations({ snapshot, onSaved }) {
  const pending = useMemo(() => snapshot.analytics.intelligence.filter((item) => item.validationStatus === 'pendente').slice(0, 12), [snapshot]);
  const [formState, setFormState] = useState({ tag: '', label: 'tema', canonical: '', reason: '', decision: 'accepted', workId: '' });
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setFeedback('');
    try {
      const response = await fetch('/api/admin/validations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha ao salvar validação.');
      setFormState((current) => ({ ...current, tag: '', canonical: '', reason: '', workId: '' }));
      onSaved();
      setFeedback('Validação registrada e modelo atualizado.');
    } catch (error) {
      setFeedback(error.message || 'Não foi possível salvar a validação.');
    } finally {
      setBusy(false);
    }
  }

  function fillFromSuggestion(item) {
    setFormState((current) => ({
      ...current,
      tag: item.tag,
      canonical: item.canonical,
      label: item.predictedLabel,
      reason: `Sugestão automática: confiança ${Math.round(item.confidence * 100)}%.`,
      decision: 'accepted',
      workId: item.affectedWorks?.[0] || ''
    }));
  }

  return (
    <div className="stack-lg">
      <SectionCard title="Sugestões Pendentes" subtitle="Clique em uma tag para preencher o formulário de validação.">
        <div className="pill-grid">
          {pending.length ? pending.map((item) => (
            <button key={item.tag} type="button" className="pill" onClick={() => fillFromSuggestion(item)}>
              <span className="pill-title">{item.tag}</span>
              <span className="pill-meta">{item.predictedLabel} · {Math.round(item.confidence * 100)}%</span>
            </button>
          )) : <div className="empty-line">Não há validações pendentes com dados suficientes.</div>}
        </div>
      </SectionCard>

      <SectionCard title="Registrar Validação" subtitle="Ao validar, o modelo de aprendizado incremental usa essa decisão como dado de treino.">
        <form className="form-grid" onSubmit={submit}>
          <div className="field-group">
            <label className="field-label" htmlFor="validation-tag">Tag</label>
            <input id="validation-tag" className="glass-input" value={formState.tag} onChange={(event) => setFormState((current) => ({ ...current, tag: event.target.value }))} />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="validation-label">Categoria</label>
            <select id="validation-label" className="glass-input" value={formState.label} onChange={(event) => setFormState((current) => ({ ...current, label: event.target.value }))}>
              {ENTITY_TYPES.map((label) => <option key={label} value={label}>{label}</option>)}
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="validation-canonical">Termo canônico</label>
            <input id="validation-canonical" className="glass-input" value={formState.canonical} onChange={(event) => setFormState((current) => ({ ...current, canonical: event.target.value }))} placeholder="Opcional" />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="validation-work">Obra relacionada (opcional)</label>
            <input id="validation-work" className="glass-input" value={formState.workId} onChange={(event) => setFormState((current) => ({ ...current, workId: event.target.value }))} placeholder="Id da obra" />
          </div>
          <div className="field-group field-span-2">
            <label className="field-label" htmlFor="validation-reason">Comentário/Justificativa</label>
            <textarea id="validation-reason" className="glass-input glass-textarea" value={formState.reason} onChange={(event) => setFormState((current) => ({ ...current, reason: event.target.value }))} placeholder="Explique por que essa tag pertence à categoria e qual é o termo preferido." />
          </div>
          <div className="field-span-2 gate-footer">
            <button type="submit" className="action-button" disabled={busy || !formState.tag.trim() || !formState.label.trim()}>{busy ? 'Salvando...' : 'Salvar Validação'}</button>
          </div>
          {feedback ? <div className="field-span-2 info-inline">{feedback}</div> : null}
        </form>
      </SectionCard>

      <SectionCard title="Histórico" subtitle="Últimas validações registradas.">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Data</th><th>Tag</th><th>Categoria</th><th>Canônico</th><th>Decisão</th></tr></thead>
            <tbody>
              {(snapshot.raw.validations || []).slice(-12).reverse().map((item) => (
                <tr key={item.id}>
                  <td>{String(item.createdAt).slice(0, 10)}</td>
                  <td>{item.tag}</td>
                  <td>{item.label}</td>
                  <td>{item.canonical}</td>
                  <td>{item.decision}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
