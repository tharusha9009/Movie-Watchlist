import { useParams } from 'react-router-dom';

function MovieFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditMode = id !== undefined;

  return (
    <section>
      <h1>{isEditMode ? 'Edit movie' : 'Add a movie'}</h1>
      <p>The form will go here (30 Dec).</p>
    </section>
  );
}

export default MovieFormPage;