import { StarIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (

    <div className="flex flex-col justify-between p-3 bg-gray-800 rounded-2xl hover:-translate-y-1 transition duration-300 w-66">

      <img onClick={() => {navigate(`/movie/${movie.id}`);
        window.scrollTo(0, 0);
      }}
        src={movie?.image} alt={movie?.title} className="rounded-lg h-52 w-full object-cover cursor-pointer" onError={(e) => {
          e.target.src = "https://via.placeholder.com/400x250?text=Movie";
        }} />

      <p className="font-semibold mt-2 truncate">{movie.title} </p>
      

      <div className="flex items-center justify-between mt-4 pb-3"> 

        <button onClick={() => {navigate(`/movie/${movie.id}`);
          window.scrollTo(0, 0);
        }}

          className="px-4 py-2 text-xs bg-pink-500 hover:bg-pink-600 transition rounded-full font-medium cursor-pointer" > Buy Tickets
        </button>

        <p className="flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1">
          <StarIcon className="w-4 h-4 text-primary fill-primary" />
             8.5
        </p>

      </div>
    </div>
  );
};

export default MovieCard;