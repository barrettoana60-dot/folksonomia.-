'use client';

import { useMemo, useState } from 'react';
import SectionCard from '@/components/common/SectionCard';

function SimpleTable({ headers, rows }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((row, index) => (
            <tr key={row.id || index}>
              {headers.map((header) => <td key={`${row.id || index}-${header}`}>{row[header]}</td>)}
            </tr>
          )) : (
            <tr><td colSpan={headers.length} className="empty-line">Sem dados disponíveis.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminSnapshot({ snapshot }) {
  const [expanded, setExpanded] = useState(false);
  const analytics = snapshot.analytics;

  const automation = useMemo(() => analytics?.automationQueue?.slice(0, expanded ? 20 : 8) || [], [analytics, expanded]);
  const insights = useMemo(() => analytics?.intelligence?.slice(0, expanded ? 20 : 8) || [], [analytics, expanded]);

  return (
    <div className="stack-lg">
      <SectionCard title="Automação Curatorial" subtitle="Fila de recomendações geradas pelo aprendizado incremental.">
        <SimpleTable
          headers={['priority', 'type', 'tag', 'canonical', 'label', 'reason']}
          rows={automation.map((item) => ({
            priority: item.priority,
            type: item.type,
            tag: item.tag,
            canonical: item.canonical,
            label: item.label,
            reason: item.reason
          }))}
        />
      </SectionCard>
      <SectionCard title="Inteligência sobre Tags" subtitle="Resumo do vocabulário social com categoria sugerida, canonical e sinais emergentes." actions={<button type="button" className="ghost-button" onClick={() => setExpanded((current) => !current)}>{expanded ? 'Mostrar menos' : 'Mostrar mais'}</button>}>
        <SimpleTable
          headers={['tag', 'count', 'predictedLabel', 'confidence', 'canonical', 'validationStatus']}
          rows={insights.map((item) => ({
            tag: item.tag,
            count: item.count,
            predictedLabel: item.predictedLabel,
            confidence: `${Math.round(item.confidence * 100)}%`,
            canonical: item.canonical,
            validationStatus: item.validationStatus
          }))}
        />
      </SectionCard>
      <SectionCard title="Conexões Lexicais" subtitle="Tags com alta similaridade lexical, úteis para reconciliação e clusters.">
        <SimpleTable
          headers={['source', 'target', 'weight', 'reason']}
          rows={(analytics?.similarityEdges || []).slice(0, 12).map((edge) => ({
            source: edge.source,
            target: edge.target,
            weight: edge.weight,
            reason: edge.reason
          }))}
        />
      </SectionCard>
      <SectionCard title="Linha do Tempo" subtitle="Evolução de marcações por dia (últimos registros).">
        <SimpleTable
          headers={['date', 'totalTags', 'uniqueTags', 'participants']}
          rows={(analytics?.timeline || []).slice(-12).map((row) => ({
            date: row.date,
            totalTags: row.totalTags,
            uniqueTags: row.uniqueTags,
            participants: row.participants
          }))}
        />
      </SectionCard>
    </div>
  );
}
