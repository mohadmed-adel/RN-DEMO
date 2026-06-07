import { Image, Text, View, ActivityIndicator, FlatList } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "expo-router";
import useFetch from "../../../services/useFetch";
import { fetchMovies } from "../../../services/api";
import MovieCard from "@/components/MovieCard";

export default function Index() {
  const router = useRouter();
  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch<MoviesResponse>(() => fetchMovies({ query: "" }));

  const movieList = movies?.results ?? [];

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      {moviesLoading ? (
        <ActivityIndicator
          size="large"
          color="#0000ff"
          className="mt-10 self-center"
        />
      ) : moviesError ? (
        <View className="flex-1 px-5 justify-center">
          <Image
            source={icons.logo}
            className="w-12 h-10 mt-20 mb-5 mx-auto"
          />
          <Text className="text-red-500 text-center mt-10">
            {moviesError.message}
          </Text>
        </View>
      ) : (
        <FlatList
          className="flex-1 px-5"
          data={movieList}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
          
          renderItem={({ item }) => (
            <MovieCard movie={item} />
          )}
          ListHeaderComponent={
            <View>
              <Image
                source={icons.logo}
                className="w-12 h-10 mt-20 mb-5 mx-auto"
              />
              <SearchBar
                onPress={() => router.push("/search")}
                placeholder="Search"
              />
              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Latest Movies ({movieList.length})
              </Text>
            </View>
          }
          ListEmptyComponent={
            <Text className="text-white text-center mt-5">No movies found</Text>
          }
          contentContainerStyle={{
            minHeight: "100%",
            paddingBottom: 10,
          }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
