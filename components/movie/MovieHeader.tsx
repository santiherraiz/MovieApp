import { View, Text, useWindowDimensions, Pressable, Image } from 'react-native'
import React from 'react'
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface Props {
    poster: string;
    originalTitle: string;
    title: string;
}

const MovieHeader = ({ poster, originalTitle, title }: Props) => {

    const { height: screenHeight } = useWindowDimensions();

    return (
        <>
            <LinearGradient 
                colors={['rgba(0,0,0,0.3)', 'transparent']}
                start={{ x: 0, y: 0 }}
                style={{
                    position: 'absolute',
                    zIndex: 1,
                    width: '100%',
                    height: screenHeight * 0.7,
                }}
            />

            <View style={{
                position: 'absolute',
                zIndex: 99,
                elevation: 9,
                top: 40,
                left: 10,
            }}>

                <Pressable onPress={() => router.dismiss()} >
                    <Ionicons name='arrow-back' size={30} color='white' className='shadow' />
                </Pressable>

            </View>

            <View
                style={{
                    height: screenHeight * 0.7,
                }}
                className='shadow-xl shadow-black/20'
            >
                <View className='flex-1 rounded-b-[25px] overflow-hidden'>
                    <Image
                        source={{ uri: poster }}
                        resizeMode='cover'
                        className='w-full h-full'
                    />
                </View>

                <View className='px-5 mt-5'>
                    <Text className='font-normal'> {originalTitle} </Text>
                    <Text className='font-semibold text-2xl'> {title} </Text>
                </View>
            </View>
        </>

    )
}

export default MovieHeader