import React from "react"
import { StyleSheet, Text, View, Image, SafeAreaView, TouchableHighlight, Button, Platform, StatusBar, useWindowDimensions} from 'react-native';
import { useDeviceOrientation } from "@react-native-community/hooks";

export default function App() {

  console.log(useWindowDimensions());
  console.log(useDeviceOrientation());

  return (
  <View>

  </View>
  );
      
  
  
  
  {/* <View
        <SafeAreaView style={styles.container}>
        style={{
          backgroundColor: "dodgerblue",
          width: "100%",
          height: useDeviceOrientation() === "landscape" ? "100%" : "30%",
        }}>
        </View>
      />
      <Button title='Click' onPress={() => alert("Button pressed")} />
      <Text>Changing text to test how it works</Text>
      <TouchableHighlight onPress={() => console.log("Image tapped")}>
        <Image source={{
          width: 200,
          height: 300,
          uri: "https://picsum.photos/200/300"
        }} />
        <StatusBar style="auto" />
        </SafeAreaView>
        </TouchableHighlight> */}
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});
