import React, {useState, useRef, useEffect} from 'react'
import { Dimensions, FlatList, Image, SafeAreaView, StyleSheet, View } from 'react-native';

import TrackPlayer, {
    Event,
    Track,
    useTrackPlayerEvents
} from 'react-native-track-player'
import { playListData } from '../constants';
import SongInfo from '../components/SongInfo';
import SongSlider from '../components/SongSlider';
import ControlCenter from '../components/ControlCenter';



const {width} = Dimensions.get('window')

const MusicPlayer = () => {
    const [track, setTrack] = useState<Track | null>()
    const [trackIndex, setTrackIndex] = useState<number>(0)
    const flatListRef = useRef<FlatList>(null)

    useTrackPlayerEvents([Event.PlaybackTrackChanged], async event => {
        switch (event.type) {
            case Event.PlaybackTrackChanged:
                if (event.nextTrack !== null && event.nextTrack !== undefined) {
                    const playingTrack = await TrackPlayer.getTrack(event.nextTrack)
                    setTrack(playingTrack)
                    
                    // Find the index in our playlist data
                    const playlistIndex = playListData.findIndex(track => track.id === playingTrack?.id)
                    if (playlistIndex !== -1) {
                        setTrackIndex(playlistIndex)
                    }
                }
                break;
        
        }
    })

    useEffect(() => {
        if (flatListRef.current && trackIndex !== null && trackIndex >= 0 && trackIndex < playListData.length) {
            try {
                flatListRef.current.scrollToIndex({
                    index: trackIndex,
                    animated: true,
                })
            } catch (error) {
                console.log('ScrollToIndex error:', error)
                // Fallback: scroll to offset
                flatListRef.current.scrollToOffset({
                    offset: trackIndex * width,
                    animated: true,
                })
            }
        }
    }, [trackIndex])

    useEffect(() => {
        // Initialize the current track when component mounts
        const getCurrentTrack = async () => {
            const currentTrackIndex = await TrackPlayer.getCurrentTrack()
            if (currentTrackIndex !== null) {
                const currentTrack = await TrackPlayer.getTrack(currentTrackIndex)
                setTrack(currentTrack)
                
                // Find the index in our playlist data
                const playlistIndex = playListData.findIndex(track => track.id === currentTrack?.id)
                if (playlistIndex !== -1) {
                    setTrackIndex(playlistIndex)
                }
            }
        }
        getCurrentTrack()
    }, [])

    const renderArtWork = ({item}: {item: Track}) => {
        return(
            <View style={styles.listArtworkWrapper}>
                <View style={styles.artworkWrapper}>
                    <Image
                        source={{uri: item.artwork?.toString()}}
                        style={styles.artworkImg}
                        resizeMode="cover"
                    />
                </View>
            </View>
        )
    }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.smallcontainer}>
        <FlatList 
        ref={flatListRef}
        horizontal
        data={playListData}
        renderItem={renderArtWork}
        keyExtractor={song => song.id.toString()}
        showsHorizontalScrollIndicator={false}
        pagingEnabled={true}
        scrollEnabled={false}
        onScrollToIndexFailed={(info) => {
            const wait = new Promise(resolve => setTimeout(() => resolve(null), 500));
            wait.then(() => {
                flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
            });
        }}
        />

        <SongInfo track={track}/>
        <SongSlider />
        <ControlCenter />
 </View>
    </SafeAreaView>
  )
}


  

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        backgroundColor: '#001d23',
    },
    smallcontainer:{
      height: "95%",
    },
    listArtworkWrapper: {
        width: width,
        justifyContent: 'center',
        alignItems: 'center',
    },
    artworkWrapper: {
        width: 300,
        height: 340,
        marginBottom: 10,
        shadowColor: '#ccc',
        shadowOffset: {
            width: 5,
            height: 5,
        },
        shadowOpacity: 0.5,
        shadowRadius: 3.84,
        elevation: 5,
    },

    artworkImg: {
        width: '100%',
        height: '100%',
        borderRadius: 15,
    },
});

export default MusicPlayer