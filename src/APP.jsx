import { useState } from 'react';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(0);

  const handleItemAdded = () => {
    setRefresh(prev => prev + 1);
  };

  return (
    <div className="App" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <header>
        <h1>Inventory Management</h1>
      </header>
      <main>
        <ItemForm onItemAdded={handleItemAdded} />
        <hr />
        <ItemList refreshTrigger={refresh} />
      </main>
    </div>
  );
}

export default App;
