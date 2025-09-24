import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TrackPlayer, {State, usePlaybackState} from 'react-native-track-player'
import  Icon  from 'react-native-vector-icons/MaterialIcons'
import { playbackService } from '../../musicPlayerServices'
export default function ControlCenter() {
  const playBackState = usePlaybackState();

  const skipToNext = async() => {
    await TrackPlayer.skipToNext()
  }

  const skipToPrevious = async() => {
    await TrackPlayer.skipToPrevious()
  }

  const togglePlayBack = async(playback:State) => {
    const currentTrack = await TrackPlayer.getCurrentTrack();
    if(currentTrack != null){
      if(playback===State.Paused || playback===State.Ready){
        await TrackPlayer.play()
      }
      else{
        await TrackPlayer.pause()
      }
    }
  }

  return (
    <View style={styles.control}>
      <Pressable>
        <Icon name='skip-previous' size={40} color={'white'} onPress={skipToPrevious}/>
      </Pressable>
      <Pressable>
        <Icon name={playBackState===State.Playing ? 'pause-circle-filled' : 'play-circle-filled'} 
        size={60} color={'white'} onPress={() => togglePlayBack(playBackState)}/>
      </Pressable>
      <Pressable>
        <Icon name='skip-next' size={40} color={'white'} onPress={skipToNext}/>
      </Pressable>
    </View>
  )
}



const styles = StyleSheet.create({
  control:{
    width:'100%',

    alignItems:'center',
    justifyContent:'space-evenly',
    flexDirection:'row',
    paddingBottom:30,
  }
})