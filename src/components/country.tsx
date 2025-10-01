// import { FavoriteIcon } from "../icons/favorite";
import { FaStar } from "react-icons/fa";
import type { Country } from "../utils/types";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useFavorites } from "../hooks/use-favorites";

type CountryCardProps = {
  country: Country;
  setFavorite: (name: string) => void;
  isFavorite: boolean
};

export function CountryCard({ country,setFavorite, isFavorite }: CountryCardProps) {
  return (
    <Link
      to={`/countries/${country.name.common}`}
      className="group bg-gray-800/90 backdrop-blur rounded-2xl overflow-hidden hover:bg-gray-800 transition-all duration-500 transform hover:-translate-y-2 border-2 border-purple-500/30 hover:border-pink-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]"
    >
      <div className="relative">
        <img
          src={country.flags.png}
          alt={country.flags.alt || `${country.name.common} flag`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent">
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
              {country.name.common}
            </h2>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-x-2">
          <button
            onClick={(event) => {
              event.preventDefault();
              setFavorite(country.name.common);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/80 backdrop-blur border-2 border-purple-500/30 hover:border-pink-500/50 text-purple-300 hover:text-pink-300 transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]"
            aria-label="Toggle favorite"
          >
          <FaStar className={isFavorite ? "text-red-300" : "text-gray-400"}/>

          </button>
          <div className="px-3 py-1.5 bg-gray-900/80 backdrop-blur-sm rounded-full text-sm font-medium text-purple-300 border border-purple-500/30">
            {country.region}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-gray-300">
          <div className="space-y-3">
            <p className="flex items-center space-x-2">
              <span className="text-purple-400">🏛️</span>
              <span>
                <span className="block text-xs text-gray-400">Capital</span>
                <span className="block font-medium">
                  {country.capital?.[0] || "N/A"}
                </span>
              </span>
            </p>
            <p className="flex items-center space-x-2">
              <span className="text-purple-400">👥</span>
              <span>
                <span className="block text-xs text-gray-400">Population</span>
                <span className="block font-medium">
                  {country.population.toLocaleString()}
                </span>
              </span>
            </p>
          </div>
          <div className="space-y-3">
            <p className="flex items-center space-x-2">
              <span className="text-purple-400">🌍</span>
              <span>
                <span className="block text-xs text-gray-400">Region</span>
                <span className="block font-medium">
                  {country.subregion || country.region}
                </span>
              </span>
            </p>
            <p className="flex items-center space-x-2">
              <span className="text-purple-400">💰</span>
              <span>
                <span className="block text-xs text-gray-400">Currency</span>
                <span className="block font-medium">
                  {Object.values(country.currencies || {})[0]?.symbol || "N/A"}
                </span>
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-700/50">
          {Object.values(country.languages || {})
            .slice(0, 3)
            .map((lang, index) => (
              <span
                key={index}
                className="px-2.5 py-1 text-xs rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 group-hover:bg-pink-500/10 group-hover:border-pink-500/20 group-hover:text-pink-300 transition-colors duration-300"
              >
                {lang}
              </span>
            ))}
        </div>
      </div>
    </Link>
  );
}
