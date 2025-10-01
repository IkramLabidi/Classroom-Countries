import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";


export function useFavorites() {
  const [favorites, setFavorites] = useState<Record<string, number>>(() => {
    const storedFavorites = localStorage.getItem("favorite");
    if (!storedFavorites) return {};

    try {
      return JSON.parse(storedFavorites);
    } catch (error) {
      setFavorites({});
    }
  });
  useEffect(() =>{
    localStorage.setItem("favorite", JSON.stringify(favorites));
  }, [favorites]);

  const number= Object.values(favorites).filter((value)=> value===1).length;
  
  

  return { favorites, setFavorites , number};
}
