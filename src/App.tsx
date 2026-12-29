import {Route, Routes} from 'react-router-dom'
import MainLayout from './layouts/MainLayout';
import Homepage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import MovieListPage from './pages/MovieListPage';
import MovieDetailPage from './pages/MovieDetailsPage';
import MovieFormPage from './pages/MovieFormPage';
import NotFoundPage from './pages/NotFoundPage';



function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Homepage />} />
        <Route path="login" element={<LoginPage />} />

        <Route path="movies" element={<MovieListPage />} />

        <Route path="movies/new" element={<MovieFormPage/>}/>
        <Route path="movies/:id" element={<MovieDetailPage />} />

        <Route path="movies/:id/edit" element={<MovieFormPage />}/>
        
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;