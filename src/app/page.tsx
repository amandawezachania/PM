export default function Home() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Backend Emisi Karbon - API Only</h1>
      <p>Gunakan endpoint di bawah ini untuk menguji backend:</p>
      <ul>
        <li>/api/asrama</li>
        <li>/api/tarif</li>
        <li>/api/bills</li>
        <li>/api/bills/validate</li>
        <li>/api/dashboard/emisi</li>
        <li>/api/dashboard/tren</li>
        <li>/api/dashboard/logs</li>
      </ul>
    </main>
  );
}
