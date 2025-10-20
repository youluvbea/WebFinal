import { useEffect, useState } from "react";
import PostagemService from "../../services/PostagemService"; // Importando o serviço

const GenreFilter = ({ onGenreChange }) => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);

  // Função para buscar gêneros da API
  const fetchGenres = async () => {
    setLoading(true);
    try {
      const response = await PostagemService.findGeneros();
      setGenres(response.data || []);
    } catch (error) {
      console.error("Erro ao carregar gêneros", error);
      setGenres([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  return (
    <div className="genre-filter">
      <label htmlFor="genre-select">Filtrar por Gênero</label>
      <select
        id="genre-select"
        onChange={(e) => onGenreChange(e.target.value)}
      >
        <option value="all">Todos os Gêneros</option>
        {loading ? (
          <option>Carregando...</option>
        ) : (
          genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.nome}
            </option>
          ))
        )}
      </select>
    </div>
  );
};

export default GenreFilter;
