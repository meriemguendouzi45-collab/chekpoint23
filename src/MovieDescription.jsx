import { useParams, useNavigate } from "react-router-dom";
import "./MovieDescription.css";

function MovieDescription({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="details-container">
      <h1>{movie.title}</h1>

      <p className="description">{movie.description}</p>

      <div className="video-container">
        <iframe
          src={movie.trailer}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Go Back
      </button>
    </div>
  );
}

export default MovieDescription;
