import { useEffect, useState } from "react";

const Header = ({ onSearch, theme, setTheme, showFavorites, onToggleFavorites }) => {

    const [searchValue, setSearchValue] = useState("");

    const handleSearch = async (e) => {
        if(e.key !== "Enter") return;
        
        if(!searchValue.trim()) return;

        onSearch(searchValue);
        setSearchValue("");
    };

    return ( 
        <header className="header-container">
            <div className="logo-section"> 
                <img src="/cloud.png" alt="weather-icon" className="cloud-logo" />
                <h1>Weather</h1>
            </div>
            <div className="search-input-container">
                <img src="/search-symbol.png" alt="search" className="search-icon" />
                <input 
                type="text" 
                placeholder="Search city..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={handleSearch}
                />
            </div>
            <button 
            className="icon-button favorite-btn"
            onClick={onToggleFavorites}
            >
                <img src={showFavorites ? "/star.png" : "/star1.png"} alt="favorite" />
            </button>
            <button
            className="icon-button theme-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
                <img src={theme === "dark" ? "/sunny.png" :"/half-moon.png"} alt="theme-toggle" />
            </button>
        </header>
     );
}
 
export default Header;