// Página placeholder — substitua pela primeira landing page do projeto.
// Siga a convenção: este arquivo só importa o template.
// Exemplo: import { NomeDaPagina } from '../templates/NomeDaPagina';

const IndexPage = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, sans-serif',
      background: '#111',
      color: '#fff',
    }}
  >
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Template pronto</h1>
      <p style={{ color: '#aaa' }}>
        Crie sua primeira página em <code>src/pages/</code> e o template em{' '}
        <code>src/templates/</code>.
      </p>
    </div>
  </div>
);

export default IndexPage;
