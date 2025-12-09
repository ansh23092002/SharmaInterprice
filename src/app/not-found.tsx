export const dynamic = 'force-dynamic';

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, sans-serif' }}>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '4rem', fontWeight: 'bold', color: '#000000', marginBottom: '1rem' }}>404</h1>
            <p style={{ fontSize: '1.25rem', color: '#666666' }}>Page not found</p>
          </div>
        </div>
      </body>
    </html>
  );
}