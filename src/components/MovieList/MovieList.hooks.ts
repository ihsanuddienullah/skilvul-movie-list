import { useCallback, useState } from "react";
import MOVIES_DATA from "../../data/movies.json";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { IMovie, IMovies } from "../../utils/types";

type RootStackParamList = {
  Detail: { movieId: number };
};

const useCustom = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [moviesData] = useState<IMovie[]>(MOVIES_DATA.movies);

  const handleClickMovie = useCallback((item: IMovie) => {
    navigation.navigate("Detail", { movieId: item.id })
  }, [navigation]);

  return {
    data: {
      moviesData,
    },
    methods: {
      handleClickMovie
    }
  };
};

export default useCustom;
