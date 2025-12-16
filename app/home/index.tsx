import MainSlideShow from "@/components/MainSlideShow";
import MovieHorizontalList from "@/components/MovieHorizontalList";
import { topRatedMoviesAction } from "@/core/actions/movies/top-rated.action";
import { useMovies } from "@/presentation/hooks/useMovies";
import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = ()=> {

    const { nowPlayingQuery, popularMoviesQuery, topRatedMoviesQuery, upcomingMoviesQuery } = useMovies();

    if (nowPlayingQuery.isLoading || !nowPlayingQuery.data) {
        return (
            <SafeAreaView className="justify-center items-center flex-1">
                <ActivityIndicator color="purple" size={40}/>
            </SafeAreaView>
        )
    }

    return (
        <View style={{paddingTop: 20}}>

            <MainSlideShow movies={nowPlayingQuery.data ? nowPlayingQuery.data : []} />

            <MovieHorizontalList 
                title="Populares" 
                movies={popularMoviesQuery.data ?? []} 
                className="mb-5"
            />

            <MovieHorizontalList 
                title="Mejor Calificadas" 
                movies={topRatedMoviesQuery.data?.pages.flat() ?? []}
                className="mb-5" 
                loadNextPage={() => topRatedMoviesQuery.fetchNextPage()}
            />

            <MovieHorizontalList 
                title="Próximamente" 
                movies={upcomingMoviesQuery.data ?? []}
                className="mb-5"
            />
        </View>
    )
}

export default HomeScreen