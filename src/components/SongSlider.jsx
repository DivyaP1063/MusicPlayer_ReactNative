import Slider from '@react-native-community/slider';
import React from 'react'
import { View, StyleSheet, Text } from 'react-native';
import {useProgress} from 'react-native-track-player'

const SongSlider = () =>  {
    const {position, duration} = useProgress();

  return (
    <View style={styles.control}>
      <Slider style={styles.slider}
        value={position}
        minimumValue={0}
        maximumValue={duration}
        thumbTintColor="#FFF"
        maxinmumTrackTintColor="#FFF"
      />

      <View style={styles.info}>
        <Text>{new Date(position * 1000).toISOString().substring(15, 19)}</Text>
        <Text>{new Date((duration-position) * 1000).toISOString().substring(15, 19)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  control:{
    width:'100%',

  },
  slider:{
    width:'100%',
    height:40,
  },
  info:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:14,

  }
})

export default SongSlider