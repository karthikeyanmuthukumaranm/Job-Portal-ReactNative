import { StyleSheet, Text, View,Image } from 'react-native';


export default function Hello(){
    return(
        <View>
             <Text>Hii</Text>
             <Image source={require("../assets/adaptive-icon.png")} style={styles.Image}/>
        </View>
    )  
}
const styles = StyleSheet.create({
        Image:{
            width:300,
            height:200
        }
})