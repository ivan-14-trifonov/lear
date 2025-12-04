import React, { useState } from 'react';

const App: React.FC = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleRequest = async () => {
    setLoading(true);
    try {
      // Use the backend URL during development, and relative path in production
      const apiUrl = process.env.NODE_ENV === 'development' ? 'http://localhost:5001/api' : '/api';
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      setResponse(data.message);
    } catch (error) {
      setResponse('Error: ' + (error instanceof Error ? error.message : 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Lear Frontend</h1>
        <p>React with TypeScript</p>
        <button onClick={handleRequest} disabled={loading}>
          {loading ? 'Загрузка...' : 'Отправить запрос'}
        </button>
        {response && (
          <div>
            <h3>Ответ от сервера:</h3>
            <p>{response}</p>
          </div>
        )}
      </header>
    </div>
  );
};

export default App;