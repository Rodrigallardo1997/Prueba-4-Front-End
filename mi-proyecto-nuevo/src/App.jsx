import { useState, useEffect } from 'react';
import './index.css';
import PostItForm from './components/PostItForm';
import PostItList from './components/PostItList';

function App() {
  const [notes, setNotes] = useState(() => {      // iniciamos el LocalStored
    const stored = localStorage.getItem('postit-notes');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => { 
    localStorage.setItem('postit-notes', JSON.stringify(notes));  // se guardan las notas cada vez k reiniciemos la pagina
  }, [notes]);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="container">
      <h1 className="text-center text-white mb-4" style={{ fontFamily: 'Reenie Beanie', fontSize: '4rem' }}>
        Evaluación 3 Creación de post-it
      </h1>
      <PostItForm onAddNote={addNote} />
      <PostItList notes={notes} onDeleteNote={deleteNote} />
    </div>
  );
}

export default App;