import { View,StyleSheet,Text } from "react-native"
import {DataTable} from "react-native-paper"


export default function UsersData(){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>UsersData</Text>
            <DataTable>
                <DataTable.Header>
                    <DataTable.Title>Name</DataTable.Title>
                    <DataTable.Title>Age</DataTable.Title>
                </DataTable.Header>
                <DataTable.Row>
                    <DataTable.Cell>Karthi</DataTable.Cell>
                    <DataTable.Cell>21</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                    <DataTable.Cell>Steve</DataTable.Cell>
                    <DataTable.Cell>22</DataTable.Cell>
                </DataTable.Row>
            </DataTable>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        padding:20,
        marginTop:50
    }
})