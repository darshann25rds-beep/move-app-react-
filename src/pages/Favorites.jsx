import "../css/Favorites.css"
import {useMovieContext} from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites(){
    const {favorites} = useMovieContext();

    if(favorites.length > 0){
        return <div className="favorites">
            <h2>Darshan's Favorite Movies</h2>
            <div className="movies-grid">
                {favorites.map(movie => 
                <MovieCard key={movie.id} movie={movie} />)}
            </div>
        </div>
    }
    else{
        return <div className="favorites-empty">   
            <h2>No favorite movies yet.</h2>
            <p>Click the heart icon on a movie to add it to your favorites.</p>
        </div> 
    }
}

export default Favorites;