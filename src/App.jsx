import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { List } from './pages/List';
import { Create } from './pages/Create';
import { Edit } from './pages/Edit';
import { Categories } from './pages/Categories';
import './App.css';

function App() {
  return (
    <div className='container'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<List />} />
          <Route path='/create' element={<Create />} />
          <Route path='/edit/:id' element={<Edit />} />
          <Route path='/categories' element={<Categories />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
