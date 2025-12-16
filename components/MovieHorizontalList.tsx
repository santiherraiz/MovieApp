import { View, Text, FlatList, NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import React, { use, useEffect, useRef } from 'react'
import { Movie } from '@/infrastructure/interfaces/movie.interface';
import { SafeAreaView } from 'react-native-safe-area-context';
import MoviePoster from './MoviePoster';

interface Props {
    title?: string;
    movies: Movie[];
    className?: string;
    loadNextPage?: () => void;
}

const MovieHorizontalList = ({ title, movies, className, loadNextPage }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [movies]);

    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (isLoading.current) return;

        const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;

        const isEndReached = contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;
    
        if (!isEndReached) return;

        isLoading.current = true;

        console.log('Cargar más películas...');

        loadNextPage && loadNextPage();
    }

    return (
        <SafeAreaView>
            {title && <Text className='font-bold text-3xl px-4 mb-2'>{title}</Text>}

            <FlatList
                horizontal
                data={movies}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, i) => `${item.id} - ${i}`}
                renderItem={({ item }) =>
                    <MoviePoster
                        id={item.id}
                        poster={item.poster}
                        smallPoster
                    />
                }
                onScroll={(event: NativeSyntheticEvent<NativeScrollEvent>) => {
                    onScroll(event);
                }}
            />

        </SafeAreaView>
    )
}

export default MovieHorizontalList