import { View, Text, Pressable, Image } from 'react-native'
import React from 'react'

interface Props {
    id: number;
    poster: string;
    smallPoster?: boolean;
}

const MoviePoster = ({ id, poster, smallPoster}: Props) => {
  return (
    <Pressable>
        <Image 
            source={{uri: poster}}
            className='shadow-lg rounded-2xl w-full h-full' 
            style={{
                width: smallPoster ? 85 : 150,
                height: smallPoster ? 130 : 250,
            }}
            resizeMode='cover'
        />
    </Pressable>
  )
}

export default MoviePoster