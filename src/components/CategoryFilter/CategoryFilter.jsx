import { useEffect, useState } from "react";
import PostagemService from "../../services/PostagemService"; // Importando o serviço

const CategoryFilter = ({ onCategoryChange }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Função para buscar categorias da API
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await PostagemService.findCategorias();
      setCategories(response.data || []);
    } catch (error) {
      console.error("Erro ao carregar categorias", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="category-filter">
      <label htmlFor="category-select">Filtrar por Categoria</label>
      <select
        id="category-select"
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">Todas as Categorias</option>
        {loading ? (
          <option>Carregando...</option>
        ) : (
          categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.nome}
            </option>
          ))
        )}
      </select>
    </div>
  );
};

export default CategoryFilter;
