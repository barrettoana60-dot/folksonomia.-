'use client';

import { useMemo, useState } from 'react';
import SectionCard from '@/components/common/SectionCard';

export default function AdminWorksManager({ snapshot, onSaved }) {
  const [formState, setFormState] = useState({ title: '', artist: '', year: '', imageUrl: '', description: '', institutionDescription: '', material: '', technique: '', place: '', period: '' });
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const works = snapshot.raw.works || [];
  const sortedWorks = useMemo(() => [...works].sort((a, b) => a.id - b.id), [works]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setFeedback('');
    try {
      const response = await fetch('/api/admin/works', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha ao cadastrar obra.');
      setFormState({ title: '', artist: '', year: '', imageUrl: '', description: '', institutionDescription: '', material: '', technique: '', place: '', period: '' });
      setFeedback('Obra cadastrada com sucesso.');
      onSaved();
    } catch (error) {
      setFeedback(error.message || 'Não foi possível cadastrar a obra.');
    } finally {
      setBusy(false);
    }
  }

  async function remove(workId) {
    if (!confirm('Tem certeza que deseja remover esta obra? As tags relacionadas também serão removidas.')) return;
    setBusy(true);
    setFeedback('');
    try {
      const response = await fetch(`/api/admin/works?id=${workId}`, { method: 'DELETE' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha ao remover obra.');
      setFeedback('Obra removida.');
      onSaved();
    } catch (error) {
      setFeedback(error.message || 'Não foi possível remover a obra.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack-lg">
      <SectionCard title="Cadastrar Nova Obra" subtitle="Adicione obras ao catálogo público.">
        <form className="form-grid" onSubmit={submit}>
          {[
            ['title', 'Título'],
            ['artist', 'Autor'],
            ['year', 'Ano'],
            ['imageUrl', 'URL da imagem']
          ].map(([field, label]) => (
            <div className="field-group" key={field}>
              <label className="field-label" htmlFor={`work-${field}`}>{label}</label>
              <input id={`work-${field}`} className="glass-input" value={formState[field]} onChange={(event) => setFormState((current) => ({ ...current, [field]: event.target.value }))} />
            </div>
          ))}
          <div className="field-group field-span-2">
            <label className="field-label" htmlFor="work-description">Descrição</label>
            <textarea id="work-description" className="glass-input glass-textarea" value={formState.description} onChange={(event) => setFormState((current) => ({ ...current, description: event.target.value }))} />
          </div>
          <div className="field-group field-span-2">
            <label className="field-label" htmlFor="work-institution">Descrição institucional</label>
            <textarea id="work-institution" className="glass-input glass-textarea" value={formState.institutionDescription} onChange={(event) => setFormState((current) => ({ ...current, institutionDescription: event.target.value }))} />
          </div>
          {[
            ['material', 'Material'],
            ['technique', 'Técnica'],
            ['place', 'Local'],
            ['period', 'Período']
          ].map(([field, label]) => (
            <div className="field-group" key={field}>
              <label className="field-label" htmlFor={`work-${field}`}>{label}</label>
              <input id={`work-${field}`} className="glass-input" value={formState[field]} onChange={(event) => setFormState((current) => ({ ...current, [field]: event.target.value }))} />
            </div>
          ))}
          <div className="field-span-2 gate-footer">
            <button type="submit" className="action-button" disabled={busy || !formState.title || !formState.artist || !formState.year || !formState.imageUrl}>{busy ? 'Salvando...' : 'Cadastrar Obra'}</button>
          </div>
          {feedback ? <div className="field-span-2 info-inline">{feedback}</div> : null}
        </form>
      </SectionCard>

      <SectionCard title="Catálogo" subtitle="Lista de obras cadastradas.">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Id</th><th>Título</th><th>Autor</th><th>Ano</th><th>Ações</th></tr></thead>
            <tbody>
              {sortedWorks.map((work) => (
                <tr key={work.id}>
                  <td>{work.id}</td>
                  <td>{work.title}</td>
                  <td>{work.artist}</td>
                  <td>{work.year}</td>
                  <td><button type="button" className="danger-link" onClick={() => remove(work.id)} disabled={busy}>Remover</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
