import { View, Text, ActivityIndicator, ScrollView } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { useMovie } from '@/presentation/hooks/useMovie';
import MovieHeader from '@/components/movie/MovieHeader';
import MovieDescription from '@/components/movie/MovieDescription';

const MovieScreen = () => {

    const { id } = useLocalSearchParams();

    const { movieQuery } = useMovie(+id)

    if (movieQuery.isLoading || !movieQuery.data) {
        return (
            <View className='flex flex-1 justify-center items-center'>
                <Text className='mb-4'>Espere por favor...</Text>
                <ActivityIndicator size={40} color='purple' />
            </View>
        )
    }

    return (
        <ScrollView>
            <MovieHeader 
                poster={movieQuery.data.poster} 
                originalTitle={movieQuery.data.originalTitle} 
                title={movieQuery.data.title} />
            
            <MovieDescription movie={movieQuery.data} />
        </ScrollView>
    )
}

export default MovieScreen