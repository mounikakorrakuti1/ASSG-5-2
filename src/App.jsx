import { useState } from "react";

import "./App.css";

import MovieCard
from "./components/MovieCard";

function App() {

    // =========================
    // MOVIE DATA
    // =========================

    const movies = [

        {
            id: 1,
            title: "Inception",
            year: 2010,
            rating: 8.8,
            genre: "Sci-Fi",
            description:
                "A dream-based thriller."
        },

        {
            id: 2,
            title: "Interstellar",
            year: 2014,
            rating: 8.7,
            genre: "Sci-Fi",
            description:
                "Space exploration and survival."
        },

        {
            id: 3,
            title: "KGF",
            year: 2018,
            rating: 8.5,
            genre: "Action",
            description:
                "Rise of Rocky in Kolar Gold Fields."
        },

        {
            id: 4,
            title: "Jersey",
            year: 2019,
            rating: 8.4,
            genre: "Drama",
            description:
                "Cricket and emotional story."
        },

        {
            id: 5,
            title: "Bahubali",
            year: 2015,
            rating: 8.2,
            genre: "Action",
            description:
                "Epic historical action drama."
        }
    ];

    // =========================
    // SEARCH STATE
    // =========================

    const [searchTerm, setSearchTerm] =
        useState("");

    // =========================
    // GENRE FILTER STATE
    // =========================

    const [selectedGenre, setSelectedGenre] =
        useState("All");

    // =========================
    // FILTER MOVIES
    // =========================

    const filteredMovies = movies.filter(movie => {

        // SEARCH FILTER

        const matchesSearch =

            movie.title
                .toLowerCase()
                .includes(
                    searchTerm.toLowerCase()
                );

        // GENRE FILTER

        const matchesGenre =

            selectedGenre === "All" ||

            movie.genre === selectedGenre;

        return (
            matchesSearch &&
            matchesGenre
        );
    });

    return (

        <div className="container">

            <h1>
                Movie List Filter & Search
            </h1>

            {/* SEARCH INPUT */}

            <input
                type="text"
                placeholder="Search movie..."
                value={searchTerm}

                onChange={(e) =>
                    setSearchTerm(e.target.value)
                }
            />

            {/* GENRE BUTTONS */}

            <div className="genre-buttons">

                <button
                    onClick={() =>
                        setSelectedGenre("All")
                    }
                >
                    All
                </button>

                <button
                    onClick={() =>
                        setSelectedGenre("Sci-Fi")
                    }
                >
                    Sci-Fi
                </button>

                <button
                    onClick={() =>
                        setSelectedGenre("Action")
                    }
                >
                    Action
                </button>

                <button
                    onClick={() =>
                        setSelectedGenre("Drama")
                    }
                >
                    Drama
                </button>

            </div>

            {/* MOVIE GRID */}

            <div className="movie-grid">

                {filteredMovies.length > 0 ? (

                    filteredMovies.map(movie => (

                        <MovieCard
                            key={movie.id}
                            {...movie}
                        />

                    ))

                ) : (

                    <h2>
                        No movies found
                    </h2>

                )}

            </div>

        </div>
    );
}

export default App;