import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import styles from './MovieItem.styles'

interface MovieItemProps {
  title: string;
  image: string;
  onPress: () => void
}

const MovieItem = ({title, image, onPress}: MovieItemProps) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.container}>
      <Image resizeMode='cover' style={styles.image} source={{uri: image}}/>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  )
}

export default MovieItem