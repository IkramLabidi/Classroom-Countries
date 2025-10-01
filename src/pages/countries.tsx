import { useState, useEffect, use } from "react";
import { Link } from "react-router";
import "../styles/countries.css";
import { FavoriteIcon } from "../icons/favorite";
import { useFavorites } from "../hooks/use-favorites";
import type { Country } from "../utils/types";
import { CountryCard } from "../components/country";

export function CountriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [countries, setCountries] = useState<Country[]>([]);
  const {favorites ,setFavorites ,number } = useFavorites();

  useEffect(() => {
    const fetcher = async () => {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,subregion,languages,currencies"
        );

        const data = await response.json();
        setCountries(data);
      } catch (error) {
        setCountries([]);
      }
    };
    
    const numOfFavCountries= Object.keys(favorites).length;

    fetcher();

    // fetch(
    //   "https://restcountries.com/v3.1/all?fields=name,flags,capital,population"
    // )
    //   .then((response) => response.json())
    //   .then((data) => setCountries(data))
    //   .catch(() => setCountries([]));
  }, []);

  useEffect(() => {
    const fetcher = async () => {
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${searchQuery}?fields=name,flags,capital,population,region,subregion,languages,currencies`
        );

        const data = await response.json();
        setCountries(data);
      } catch (error) {
        setCountries([]);
      }
    };

    if (searchQuery.trim() !== "") {
      fetcher();
    }
  }, [searchQuery]);

    

  return (
    <div className="p-6 min-h-screen bg-gray-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <div className="fixed inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-5xl font-extrabold text-center flex-1">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 animate-gradient">
            Explore Countries
          </span>
        </h1>
        <Link 
          to="/favorite-countries"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/80 backdrop-blur border-2 border-purple-500/30 hover:border-pink-500/50 text-purple-300 hover:text-pink-300 transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]"
        >
          {number}
          <FavoriteIcon />
          <span>Favorites</span>
        </Link>
      </div>

      <div className="mb-8 relative max-w-md mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search countries..."
            className="w-full px-6 py-3 rounded-xl bg-gray-800/80 backdrop-blur border-2 border-purple-500 focus:outline-none focus:border-pink-500 text-white placeholder-gray-400 transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] focus:shadow-[0_0_30px_rgba(236,72,153,0.5)]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {countries
          .filter((country) => country.name.common !== "Israel")
          .map((country) => (
            <CountryCard
            isFavorite={favorites[country.name.common]===1}
              country={country}
              key={country.name.common}
              setFavorite={(name) => {
                setFavorites((prev) => {
                  const updatedData = {
                    ...prev,
                    [name]: !prev[name] || prev[name] === 0 ? 1 : 0,
                  };

                  localStorage.setItem("favorite", JSON.stringify(updatedData));

                  return updatedData;
                });
              }}
            />
          ))}
      </div>
    </div>
  );
}
