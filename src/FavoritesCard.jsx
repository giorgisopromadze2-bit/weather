import { useEffect, useState } from "react";

const FavoritesCard = ({ weatherData, onSearch }) => {

    const [message, setMessage] = useState("");
    const [favorites, setFavorites] = useState(() => {
        try{
            return JSON.parse(localStorage.getItem("favorites")) || [];
        } catch{
            return [];
        }
    });
    
    useEffect( () => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const currentCity = weatherData?.location?.name;
    const isCurrentFavorite = currentCity && favorites.some(f => f.toLowerCase() === currentCity.toLowerCase());

    const addFavorite = () => {
        if(!currentCity) return;
        if(isCurrentFavorite){
            setMessage("This city is already in favorites");
            setTimeout(() => setMessage(""), 2000);
            return;
        }
        setFavorites(prev => [...prev, currentCity]);
    };

    const removeFavorite = (city) => {
        setFavorites(prev =>
            prev.filter(f => f.toLowerCase() !== city.toLowerCase())
        );
    };

    return ( 
        <div className="card">
            <div className="favorites-top">
                <h3>⭐ FAVORITES</h3>

                {currentCity && (
                    <button onClick={addFavorite} className="add-current-btn">
                        + Add current
                    </button>
                )}
            </div>
            {message && (
                <div className="alert-box">{message}</div>
            )}
            <div className="favorites-chips">
                {favorites.length === 0 && <p className="favorites-empty">No favorites yet</p>}
                {favorites.map((city, i) => (
                    <div key={i} className="favorite-item">
                        <span onClick={() => onSearch(city)}>{city}</span>
                        <button onClick={() => removeFavorite(city)}>×</button>
                    </div>
                ))}
            </div>
        </div>
     );
}
 
export default FavoritesCard;