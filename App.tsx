import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
const futuristicCityBackground = {
  uri: 'https://i.imgur.com/dQQU6xZ.jpeg'
};


type AppProps = {};

const App: React.FC<AppProps> = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={futuristicCityBackground}
        resizeMode="cover"
        style={styles.imageBackground}>
        
        
        <View style={styles.overlay}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>Your Next Adventure Starts Here</Text>
            <Text style={styles.subtitle}>
              Life's too short to stay in one place. Find your next favorite
              city, beach, or mountain and let's get moving!
            </Text>
          </View>

          <TouchableOpacity style={styles.button} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>

      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end', 
  },
  overlay: {
    backgroundColor: 'rgba(10, 10, 25, 0.7)',
    paddingTop: 30,
    paddingBottom: 50, 
    paddingHorizontal: 24,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  textContainer: {
    alignItems: 'center', 
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    fontFamily: 'sans-serif-thin', 
  },
  subtitle: {
    fontSize: 16,
    color: '#B0B0D0', 
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#00E5FF', 
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: 'center',
    shadowColor: '#00E5FF',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 12, 
  },
  buttonText: {
    color: '#0A1931',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;