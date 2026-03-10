import axios from "axios";
import { useEffect, useState } from "react";

function MovieSearch() {

    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios.get("https://ghibliapi.vercel.app/films")
            .then(res => {
                setMovies(res.data);
            });

    }, [])

    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">

            <h2>Search Movie</h2>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search movie..."
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredMovies.map((movie) => (
                <div key={movie.id} className="card p-3 mb-2">
                    <h4>{movie.title}</h4>
                    <p>{movie.description.substring(0, 100)}...</p>
                </div>
            ))}

        </div>
    )
}

export default MovieSearch;