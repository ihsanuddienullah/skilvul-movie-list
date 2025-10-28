import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import MovieItem from "../MovieItem";
import useCustom from "./MovieList.hooks";

const MovieList = () => {
  const { data, methods } = useCustom();

  return (
    <View style={styles.container}>
      <FlatList
        data={data.moviesData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieItem
            title={item.title}
            image={item.poster}
            onPress={() => methods.handleClickMovie(item)}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingHorizontal: 16,
    backgroundColor: "#242424",
  },
});

export default MovieList;
