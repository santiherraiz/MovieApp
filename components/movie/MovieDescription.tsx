import { View, Text } from 'react-native'
import React from 'react'
import { CompleteMovie } from '@/infrastructure/interfaces/movie.interface'
import { Formatter } from '@/helpers/formatter';

interface Props {
    movie: CompleteMovie;
}

const MovieDescription = ({ movie }: Props) => {
    return (
        <View className='mx-5'>
            <View className='flex flex-row'>
                <Text>{movie.rating}</Text>
                <Text>{movie.genres.join(', ')}</Text>
            </View>

            <Text className='text-2xl font-bold mt-5'>Sinopsis</Text>
            <Text className='font-normal mt-2'>{movie.description}</Text>

            <Text className='text-2xl font-bold mt-5'>Presupuesto</Text>
            <Text className='font-normal mt-2'>{Formatter.currency(movie.budget)}</Text>
        </View>
    )
}

export default MovieDescription