import React, { useMemo } from "react";
import MOVIES_DATA from "../../data/movies.json";

interface Props {
  movieId: string;
}

const useCustom = ({ movieId }: Props) => {
  const movieData = useMemo(() => MOVIES_DATA.find((movie) => movie.imdbID === movieId), [movieId]);

  return {
    data: {
      movieData
    },
    methods: {},
  };
};

export default useCustom;
