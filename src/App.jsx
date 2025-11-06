import { useState } from 'react'
import './App.css'

function App() {
  const [code, setCode] = useState('public class Hello { public static void main(String[] args){ System.out.println("Hi"); } }');
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);

  const send = () => {
    setLoading(true);
    fetch('http://localhost:8080/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    })
      .then(res => res.json())
      .then(data => setReport(data.report))
      .catch(err => setReport('Error: ' + err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h2>Code Review AI</h2>
      <textarea
        value={code}
        onChange={e => setCode(e.target.value)}
        rows={10}
        cols={80}
      />
      <br />
      <button onClick={send} disabled={loading}>{loading ? 'Analizando...' : 'Enviar a revisión'}</button>
      <h3>Reporte</h3>
      <pre style={{ background: '#f4f4f4', padding: 10 }}>{report}</pre>
    </div>
  );
}

export default App
