/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// import { GestureHandlerRootView, Pressable, Text } from 'react-native-gesture-handler';
import { Pressable, Text } from 'react-native';

function App() {
  return (
    // <GestureHandlerRootView>
      <Pressable
        android_ripple={{ color: 'red', borderless: false }}
        onPress={() => { console.log('Pressed!'); }}
      >
        <Text>Press Me</Text>
      </Pressable>
    // </GestureHandlerRootView>

  );
}


export default App;
