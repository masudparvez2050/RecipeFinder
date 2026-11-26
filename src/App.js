
import './App.css';
import Favorites from './components/Favorites';
import Meals from './components/Meals';
import Modal from './components/Modal';
import Search from './components/Search';
import { useGlobalContext } from './context';
import FavoriteIndicator from './components/FavoriteIndicator';
import Hero from './components/Hero';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

function App() {

  const { showModal, favorites, showFavorite } = useGlobalContext();


  return (
    <main>
      <header>
        <FavoriteIndicator />
        <Search />
        {(showFavorite && favorites.length >= 1)&& <Favorites />}
      </header>

      <Hero />

      <Meals />
      { showModal && <Modal /> }

    </main>
  );
}

export default App;
