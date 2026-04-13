'use client';

import { useEffect, useMemo, useState } from 'react';
import TopNav from '@/components/TopNav';
import TabSwitcher from '@/components/TabSwitcher';
import QuestionnaireGate from '@/components/QuestionnaireGate';
import WorksGrid from '@/components/WorksGrid';
import AdminPanel from '@/components/admin/AdminPanel';
import { APP_NAME } from '@/lib/constants';
import { createAnonymousName, createId, safeJsonParse } from '@/lib/utils';

function loadSession() {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem('folksonomia_session');
  const parsed = safeJsonParse(raw, null);
  if (!parsed) return null;
  if (!parsed.guestId || !parsed.guestName) return null;
  return parsed;
}

function saveSession(session) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('folksonomia_session', JSON.stringify(session));
}

function createSession() {
  return { guestId: createId('guest'), guestName: createAnonymousName(), questionnaireCompleted: false };
}

export default function PublicFolksonomyApp({ initialData }) {
  const [activeTab, setActiveTab] = useState('public');
  const [data, setData] = useState(initialData);
  const [session, setSession] = useState(() => loadSession() || createSession());
  const [toast, setToast] = useState('');
  const showGate = useMemo(() => !session.questionnaireCompleted, [session.questionnaireCompleted]);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  async function refreshBootstrap(nextData) {
    if (nextData) {
      setData(nextData);
      setToast('Dados atualizados com sucesso.');
      return;
    }
    try {
      const response = await fetch('/api/bootstrap', { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Falha ao atualizar dados.');
      setData(payload);
    } catch {
      setToast('Não foi possível atualizar os dados agora.');
    }
  }

  function handleCompletedQuestionnaire() {
    setSession((current) => ({ ...current, questionnaireCompleted: true }));
    setToast('Acesso liberado. Obrigado por participar.');
  }

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <main className="page-shell">
      <div className="background" aria-hidden="true" />
      <div className="page-max">
        <TopNav appName={APP_NAME} />
        {showGate ? (
          <QuestionnaireGate session={session} onCompleted={handleCompletedQuestionnaire} />
        ) : (
          <>
            <TabSwitcher activeTab={activeTab} onChange={setActiveTab} />
            {activeTab === 'public' ? (
              <WorksGrid data={data} session={session} onRefresh={refreshBootstrap} />
            ) : (
              <AdminPanel mode={data.mode} onRefresh={refreshBootstrap} />
            )}
          </>
        )}
      </div>
      {toast ? <div className="toast">{toast}</div> : null}
    </main>
  );
}
