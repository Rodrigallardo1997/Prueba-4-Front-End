import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // importe Bootstrap, lo tengo instalado en el pc
import './index.css';
import PostItForm from './components/PostItForm';
import PostItList from './components/PostItList';

function App() {
  const [notes, setNotes] = useState([]);  // Estado que almacena todas las notas

  const addNote = (newNote) => {    // Agregar una nota
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id)); //elmina por id
  };

  return (
    <div className="container">
      <h1 className="text-center text-white mb-4" style={{ fontFamily: 'Reenie Beanie', fontSize: '4rem' }}> // import de el texto
       Evaluación 3 Creacion de post-it
      </h1>
      <PostItForm onAddNote={addNote} />
      <PostItList notes={notes} onDeleteNote={deleteNote} />
    </div>
  );
}

export default App;