import { View, Text, useWindowDimensions } from 'react-native'
import React, { useRef } from 'react'
import { Movie } from '@/infrastructure/interfaces/movie.interface';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { SafeAreaView } from 'react-native-safe-area-context';
import MoviePoster from './MoviePoster';

interface Props {
    movies: Movie[];
}

const MainSlideShow = ({ movies }: Props) => {

    const ref = useRef<ICarouselInstance>(null);
    const width = useWindowDimensions().width;

    return (
        <SafeAreaView className='h-[250px] w-full'>
            <Carousel 
                ref={ref}
                data={movies}
                renderItem={({item}) => 
                    <MoviePoster 
                        id={item.id} 
                        poster={item.poster} 
                    />}
                width={200}
                height={350}
                style={{
                    width: width, 
                    height: 350,
                    justifyContent: 'center', 
                    alignItems: 'center'
                }}
                mode = 'parallax'
                modeConfig = {{
                    parallaxScrollingScale: 0.9,
                    parallaxScrollingOffset: 50
                }}
                defaultIndex={1}
            />
        </SafeAreaView>
    )
}

export default MainSlideShow