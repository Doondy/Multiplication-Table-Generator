import { useState } from 'react';

function App() {
  const [number, setNumber] = useState('');
  const [table, setTable] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    setNumber(value);

    const num = parseInt(value, 10);
    if (num > 0) {
      const newTable = Array.from({ length: 10 }, (_, i) => `${num} x ${i + 1} = ${num * (i + 1)}`);
      setTable(newTable);
    } else {
      setTable([]);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Multiplication Table Generator</h2>
      <input
        type="number"
        min="1"
        value={number}
        onChange={handleChange}
        placeholder="Enter a positive integer"
        style={{ width: '100%', padding: '8px', marginBottom: '20px' }}
      />
      <div>
        {table.map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>
    </div>
  );
}

export default App;