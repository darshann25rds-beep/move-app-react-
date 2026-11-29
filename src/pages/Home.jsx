import { useState, useEffect } from "react";
import {searchMovies,getPopularMovies} from "../services/api";
import MovieCard from "../components/MovieCard";
import "../css/Home.css"

function Home(){
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch(error){
                console.log(error);
                setError("Failed to fetch popular movies.");
            }
            finally{
                setLoading(false);
            }
        }
        loadPopularMovies();
    }, []);
    
    const handleSearch = async (e) => {
        e.preventDefault(); 
        if (!searchQuery.trim()) return
        if (loading) return

        setLoading(true)
        try{
            const searchresults = await searchMovies(searchQuery);
            setMovies(searchresults);
            setError(null);
        } catch (error){
            console.log(error);
            setError("Failed to fetch search results.");
        } finally{
            setLoading(false);
        }
    };

    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" 
            placeholder="Search for a movie..."  
            className="search-input"
            value={searchQuery}
            onChange= {(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>
        </form>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
            <div className="loading-message">Loading...</div> 
        ):(
            <div className="movies-grid">
            {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                )
            )}
        </div> 
        ) } 
    </div> 
} 

export default Home;