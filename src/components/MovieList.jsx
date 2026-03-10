import axios from "axios";
import { useEffect, useState } from "react";

function MovieList() {

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios.get("https://ghibliapi.vercel.app/films")
            .then(res => {
                setMovies(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });

    }, [])

    if (loading) {
        return <h2>Loading Movies...</h2>
    }

    return (
        <div className="container">
            <h2>Movies</h2>

            <div className="row">

                {movies.map((movie) => (
                    <div className="col-md-4" key={movie.id}>
                        <div className="card p-3 mb-3">

                            <h4>{movie.title}</h4>

                            <p>
                                {movie.description.substring(0, 120)}...
                            </p>

                            <small>
                                Director: {movie.director}
                            </small>

                        </div>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default MovieList;