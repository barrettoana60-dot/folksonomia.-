import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page-shell">
      <div className="page-max not-found-panel">
        <h1 className="main-title">Página não encontrada</h1>
        <p className="subtitle">A rota solicitada não existe nesta aplicação. Use o link abaixo para retornar ao sistema.</p>
        <div className="center-row">
          <Link href="/" className="action-button">Voltar ao início</Link>
        </div>
      </div>
    </main>
  );
}
