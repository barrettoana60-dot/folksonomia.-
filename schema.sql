'use client';

import { useMemo, useState } from 'react';
import SectionCard from '@/components/common/SectionCard';
import { QUESTION_OPTIONS } from '@/lib/constants';

export default function QuestionnaireGate({ session, onCompleted }) {
  const [formState, setFormState] = useState({ q1: QUESTION_OPTIONS.q1[0], q2: QUESTION_OPTIONS.q2[0], q3: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const disabled = useMemo(() => !formState.q3.trim(), [formState.q3]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback('');
    try {
      const response = await fetch('/api/questionnaire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guestId: session.guestId, guestName: session.guestName, ...formState })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha ao enviar o questionário.');
      onCompleted(payload);
    } catch (error) {
      setFeedback(error.message || 'Não foi possível enviar o questionário.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="questionnaire-shell">
      <h1 className="main-title">Sistema Folksonomia Digital</h1>
      <p className="subtitle">Sistema colaborativo de documentação museológica com exploração pública, análise semântica e validação curatorial.</p>
      <SectionCard title="Questionário de Acesso" subtitle="Complete as perguntas abaixo para liberar a plataforma.">
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field-group">
            <label className="field-label" htmlFor="q1">1. Qual é o seu nível de familiaridade com museus?</label>
            <select id="q1" className="glass-input" value={formState.q1} onChange={(event) => setFormState((current) => ({ ...current, q1: event.target.value }))}>
              {QUESTION_OPTIONS.q1.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="q2">2. Você já ouviu falar sobre documentação museológica?</label>
            <select id="q2" className="glass-input" value={formState.q2} onChange={(event) => setFormState((current) => ({ ...current, q2: event.target.value }))}>
              {QUESTION_OPTIONS.q2.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
          <div className="field-group field-span-2">
            <label className="field-label" htmlFor="q3">3. O que você entende por tags ou etiquetas digitais aplicadas ao acervo?</label>
            <textarea id="q3" className="glass-input glass-textarea" value={formState.q3} maxLength={900} placeholder="Descreva sua compreensão sobre o tema." onChange={(event) => setFormState((current) => ({ ...current, q3: event.target.value }))} />
          </div>
          <div className="field-span-2 gate-footer">
            <div className="inline-note">Participante anônimo atual: <strong>{session.guestName}</strong></div>
            <button type="submit" className="action-button" disabled={disabled || submitting}>{submitting ? 'Enviando...' : 'Acessar Plataforma'}</button>
          </div>
          {feedback ? <div className="error-inline field-span-2">{feedback}</div> : null}
        </form>
      </SectionCard>
    </div>
  );
}
