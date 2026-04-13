'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="pt-BR">
      <body>
        <main className="page-shell">
          <div className="page-max not-found-panel">
            <h1 className="main-title">Falha inesperada</h1>
            <p className="subtitle">O sistema encontrou um erro na renderização desta página.</p>
            <pre className="error-box">{error?.message || 'Erro desconhecido.'}</pre>
            <div className="center-row">
              <button type="button" className="action-button" onClick={() => reset()}>Tentar novamente</button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
