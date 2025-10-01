import { Link } from "react-router";
import "../styles/countries.css";
import { useFavorites } from "../hooks/use-favorites";
import { useEffect, useState } from "react";
import { CountryCard } from "../components/country";

interface Country {
  name: {
    common: string;
    official: string;
  };
  capital: string[];
  population: number;
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
  region: string;
  subregion: string;
  languages: Record<string, string>;
  currencies: Record<string, { name: string; symbol: string }>;
}

export function FavoriteCountriesPage() {
  const { favorites, setFavorites } = useFavorites();
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    const toBeFetchedCountries = Object.entries(favorites)
      .filter(([_, isFavorite]) => isFavorite === 1)
      .map(([countryName]) => countryName);

    const fetcher = async (countryName: string) => {
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${countryName}?fields=name,flags,capital,population,region,subregion,languages,currencies`
        );

        return await response.json();
      } catch (error) {
        return null;
      }
    };

    Promise.all(toBeFetchedCountries.map((countryName) => fetcher(countryName)))
      .then((countries) => countries.filter((country) => country !== null))
      .then((countries) => countries.map((country) => country[0]))
      .then((countries) => setCountries(countries));
  }, [favorites]);


  return (
    <div className="p-6 min-h-screen bg-gray-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <div className="fixed inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <h1 className="text-5xl font-extrabold mb-8 text-center">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 animate-gradient">
          Favorite Countries
        </span>
      </h1>

      {countries.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⭐</div>
          <h2 className="text-2xl font-semibold text-gray-300 mb-2">
            No Favorite Countries Yet
          </h2>
          <p className="text-gray-400 mb-6">
            Start exploring countries and add them to your favorites!
          </p>
          <Link
            to="/countries"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-purple-500 text-white hover:bg-purple-600 transition-colors duration-300 shadow-lg hover:shadow-purple-500/30"
          >
            <span className="mr-2">🌍</span>
            Explore Countries
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {countries.map((country) => (
            <CountryCard
              country={country}
               isFavorite={favorites[country.name.common]===1}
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
      )}
    </div>
  );
}
