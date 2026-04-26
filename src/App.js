import logo from './logo.svg';
import './App.css';
import Header from './component/Header';
import Home from './component/pages/Home';
import Item from './component/pages/Item';
import About from './component/pages/About';
import Product from './component/pages/Product';
import Rating from './component/pages/Rating';
import Footer from './component/Footer';
import Card from './component/pages/Card';

function App() {
  return (
    <div className="App">
        <Header/>
        <Home/>
        <Item/>
        <About/>
        <Product/>
        <Rating/>
        <Footer/>
        <Card/>
    </div>
  );
}

export default App;
