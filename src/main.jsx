import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Musicas from './pages/Musicas/Musicas'
import Filmes from './pages/Filmes/Filmes'
import ArtesDigitais from './pages/ArtesDigitais/ArtesDigitais'
import Fotografias from './pages/Fotografias/Fotografias'
import Obras from './pages/Obras/Obras'
import Explorar from './pages/Explorar/Explorar'
import Comunidade from './pages/Comunidade/Comunidade'
import Publicar from './pages/Publicar/Publicar'
import Perfil from './pages/Perfil/Perfil'
import Notificacoes from './pages/Notificacoes/Notificacoes'
import Configuracoes from './pages/Configuracoes/Configuracoes'
import PostagemNova from "./pages/Publicar/PostagemNova";
import Musics from "./pages/Musicas/Musics";
import Films from "./pages/Filmes/Films";
import ArtsDigitais from "./pages/ArtesDigitais/ArtsDigitais";
import Obra from "./pages/Obras/Obra";
import Fotografia from "./pages/Fotografias/Fotografia";

const router = createBrowserRouter([
  { path: "/home", element: <Home /> },
  { path: "/musicas", element: <Musicas /> },
  { path: "/musics/:id", element: <Musics /> },
  { path: "/filmes", element: <Filmes /> },
  { path: "/films/:id", element: <Films /> },
  { path: "/arts-digitais/:id", element: <ArtsDigitais /> },
  { path: "/artes-digitais", element: <ArtesDigitais /> },
  { path: "/fotografias", element: <Fotografias /> },
  { path: "/fotografia/:id", element: <Fotografia /> },
  { path: "/obras", element: <Obras /> },
  { path: "/obra/:id", element: <Obra /> },
  { path: "/explorar", element: <Explorar /> },
  { path: "/comunidade", element: <Comunidade /> },
  { path: "/publicar", element: <Publicar /> },
  { path: "/postagemnova", element: <PostagemNova /> },
  { path: "/perfil", element: <Perfil /> },
  { path: "/notificacoes", element: <Notificacoes /> },
  { path: "/configuracoes", element: <Configuracoes /> },
  { path: "/", element: <Login /> }
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
