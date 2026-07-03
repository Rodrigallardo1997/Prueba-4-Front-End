import PostItItem from './PostItItem';

const PostItList = ({ notes, onDeleteNote }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center text-white mt-5">
        <h2>No hay notas aún</h2>
        <p>Agrega una usando el formulario.</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {notes.map((note) => (
        <div key={note.id} className="col-12 col-md-6 col-lg-3">
          <PostItItem note={note} onDelete={onDeleteNote} />
        </div>
      ))}
    </div>
  );
};

export default PostItList;