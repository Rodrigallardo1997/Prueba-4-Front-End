import { useState } from 'react';

const PostItForm = ({ onAddNote }) => {    // componente para controlar los valores de los campos
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [important, setImportant] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {  // valida que la descripción sea obligatoria
      setError('La descripción es obligatoria');
      return;
    }
    setError(''); // si no hay error no hace nada

  
    const newNote = {   // crea una nueva nota
      id: Date.now(), // identificador único
      title: title.trim() || 'Sin título', // si está vacio, pone "sin titulo"
      description: description.trim(),
      important,
    };

    onAddNote(newNote);


    setTitle('');     // limpia los campos pero dejamos título e importante opcionales
    setDescription('');
    setImportant(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-3 bg-dark bg-opacity-10 rounded">
      <div className="row g-2">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Título (opcional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Descripción * (obligatorio)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="importantCheck"
              checked={important}
              onChange={(e) => setImportant(e.target.checked)}
            />
            <label className="form-check-label text-white" htmlFor="importantCheck">
              Importante
            </label>
          </div>
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">
            Agregar
          </button>
        </div>
      </div>
      {error && <div className="text-danger mt-2">{error}</div>}
    </form>
  );
};

export default PostItForm;