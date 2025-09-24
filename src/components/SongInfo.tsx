import React, { PropsWithChildren } from 'react'
import { StyleSheet, View, Text } from 'react-native';
import { Track } from 'react-native-track-player';

type SongInfoProps=PropsWithChildren<{
  track:Track | null | undefined
}>

const SongInfo = ({track}: SongInfoProps) => {
  return (
    <View style={styles.control}>
        <View>
            <Text >
                {track?.title}
            </Text>
            <Text >
                {track?.artist}  .  {track?.album}
            </Text>
        </View>

    </View>
  )
}

const styles = StyleSheet.create({
  control:{
    width:'100%',
    height:100,
    alignItems:'center',
    justifyContent:'space-evenly',
    flexDirection:'row',
    marginBottom:20,
    
  }
})

export default SongInfo