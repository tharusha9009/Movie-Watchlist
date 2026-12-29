import { Outlet } from "react-router-dom";  
import NavBar from '../components/NavBar';

function MainLayout(){
    return(
        <div className="app-shell">
            <header className="site-header">
                <NavBar/>
            </header>

            <main id="main" className="site-main">
                <Outlet/>
            </main>
            <footer className="site-footer">
                <p>Movie Watchlist .5COSC026W coursework</p>
            </footer>

        </div>

    );
}
export default MainLayout;
