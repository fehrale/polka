import Header from "./components/Header/Header.jsx";
import Search from "./components/Search/Search.jsx";
import Catalog from "./components/Catalog/Catalog.jsx";
import Pages from "./components/Pages/Pages.jsx";

function App() {
    return (
        <div className='container'>
            <Header/>
            <Search/>
            <Catalog/>
            <Pages/>
        </div>
    )
}

export default App
