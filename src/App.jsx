import { useEffect, useState } from 'react';
import './App.css';
import SearchIcon from "./search.svg";
import MovieCard from './MovieCard';

// API Key
const API_URL = "http://www.omdbapi.com/?apikey=9f65d90";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch movies from API
  const searchMovie = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();

    // Update state only if the response is valid
    setMovies(data.Search || []);
  };

  // Run only once when the component mounts
  useEffect(() => {
    searchMovie("Batman");
  }, []); // The empty array ensures this only runs once

  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchMovie(searchTerm);
    }
  };

  return (
    <div className="app">
      <h1>MovieSpace</h1>

      <div className="search">
        <input
          placeholder="Search for Movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown} // Added keydown event
        />
        <img
          src={SearchIcon}
          alt="search"
          onClick={() => searchMovie(searchTerm)} // Search when clicking the icon
        />
      </div>
      <br></br>
      <div>
        <h3 class="text-white">YOUR SEARCH RESULT WILL APPEAR HERE!</h3>
      </div>

      {movies?.length > 0 ? (
        <div className="container">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.imdbID} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No Movies Found</h2>
        </div>
      )}
    </div>
  );
}

export default App;

// import { useEffect, useState } from 'react';
// import './App.css';
// import SearchIcon from "./search.svg";
// import MovieCard from './MovieCard';

// const API_URL = "http://www.omdbapi.com/?apikey=9f65d90";

// function App() {
//   const [movies, setMovies] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedMovie, setSelectedMovie] = useState(null); // State for the selected movie

//   // Fetch movies from API
//   const searchMovie = async (title) => {
//     const response = await fetch(`${API_URL}&s=${title}`);
//     const data = await response.json();
//     setMovies(data.Search || []);
//   };

//   // Initial fetch for "Batman" movies
//   useEffect(() => {
//     searchMovie("Batman");
//   }, []);

//   return (
//     <div className="app">
//       <h1>MovieSpace</h1>

//       {/* Search Section */}
//       <div className="search">
//         <input
//           placeholder="Search for Movies"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter") searchMovie(searchTerm);
//           }}
//         />
//         <img
//           src={SearchIcon}
//           alt="search"
//           onClick={() => searchMovie(searchTerm)}
//         />
//       </div>

//       <div className="content">
//         {/* Left Section - Selected Card */}
//         {selectedMovie && (
//           <div className="selected-card">
//             <img src={selectedMovie.Poster} alt={selectedMovie.Title} />
//           </div>
//         )}

//         {/* Right Section - Movie Description */}
//         {selectedMovie && (
//           <div className="movie-description">
//             <h2>{selectedMovie.Title}</h2>
//             <p><strong>Year:</strong> {selectedMovie.Year}</p>
//             <p><strong>Type:</strong> {selectedMovie.Type}</p>
//           </div>
//         )}
//       </div>

//       {/* "You May Also Like" Section */}
//       <h3 className="recommendation-heading">You May Also Like</h3>
//       {movies?.length > 0 ? (
//         <div className="container">
//           {movies.map((movie) => (
//             <MovieCard
//               movie={movie}
//               key={movie.imdbID}
//               onCardClick={() => setSelectedMovie(movie)} // Pass the click handler
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="empty">
//           <h2>No Movies Found</h2>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


