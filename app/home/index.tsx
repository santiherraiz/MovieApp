import MainSlideShow from "@/components/MainSlideShow";
import MovieHorizontalList from "@/components/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks/useMovie";
import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = ()=> {

    const { nowPlayingQuiery } = useMovies();

    if (nowPlayingQuiery.isLoading || !nowPlayingQuiery.data) {
        return (
            <SafeAreaView className="justify-center items-center flex-1">
                <ActivityIndicator color="purple" size={40}/>
            </SafeAreaView>
        )
    }

    return (
        <View style={{paddingTop: 20}}>
            <Text className="text-3cl font-bold px-4 mb-2">HomeScreen</Text>
            <MainSlideShow movies={nowPlayingQuiery.data ? nowPlayingQuiery.data : []} />
            <MovieHorizontalList 
                title="Populares" 
                movies={nowPlayingQuiery.data ?? []} 
            />
        </View>
    )
}

export default HomeScreen