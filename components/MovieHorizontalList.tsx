import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { Movie } from '@/infrastructure/interfaces/movie.interface';
import { SafeAreaView } from 'react-native-safe-area-context';
import MoviePoster from './MoviePoster';

interface Props {
    title?: string;
    movies: Movie[];
}

const MovieHorizontalList = ({ title, movies}: Props) => {
  return (
    <SafeAreaView>
        { title && <Text className='font-bold text-3xl px-4 mb-2'>{title}</Text> }

        <FlatList 
            horizontal
            data={movies}
            showsHorizontalScrollIndicator={false}
            keyExtractor={ (item) => item.id.toString() }
            renderItem={({item}) => 
                <MoviePoster
                    id={item.id} 
                    poster={item.poster} 
                    smallPoster
                />
            }
        />
    </SafeAreaView>
  )
}

export default MovieHorizontalList