const PostItItem = ({ note, onDelete }) => {
  const noteClass = note.important ? 'postit-important' : 'postit-normal';

  return (
    <div className={`postit ${noteClass}`}>
      <button className="delete-btn" onClick={() => onDelete(note.id)}>✕</button>
      <h3>{note.title}</h3>
      <p>{note.description}</p>
    </div>
  );
};

export default PostItItem;