import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';

import Checkbox from 'expo-checkbox';
import { useState, useEffect } from 'react';

export default function JobsScreen({ navigation }) {

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobs, setSelectedJobs] = useState([]);

  useEffect(() => {
    fetch("https://remotive.com/api/remote-jobs")
      .then(res => res.json())
      .then(data => {
        setJobs(data.jobs.slice(0, 15));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const toggleSelect = (job) => {
    const exists = selectedJobs.find(item => item.id === job.id);

    if (exists) {
      setSelectedJobs(selectedJobs.filter(item => item.id !== job.id));
    } else {
      setSelectedJobs([...selectedJobs, job]);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex:1 }}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {

          const isChecked = selectedJobs.some(j => j.id === item.id);

          return (
            <View style={styles.card}>
              <View style={styles.row}>
                <Checkbox
                  value={isChecked}
                  onValueChange={() => toggleSelect(item)}
                />
                <View style={{ marginLeft:10 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text>{item.company_name}</Text>

                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate("JobDetails", { job: item })
                    }
                  >
                    <Text style={{ color:"blue", marginTop:5 }}>
                      View Details
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />

      <TouchableOpacity
        style={styles.footer}
        onPress={() =>
          navigation.navigate("SavedJobs", { savedJobs: selectedJobs })
        }
      >
        <Text style={{ color:"#fff" }}>
          Save Selected ({selectedJobs.length})
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  card:{
    backgroundColor:"#fff",
    padding:15,
    margin:10,
    borderRadius:10,
    elevation:2
  },
  row:{
    flexDirection:'row',
    alignItems:'center'
  },
  title:{
    fontWeight:'bold'
  },
  footer:{
    backgroundColor:"#007bff",
    padding:15,
    alignItems:'center'
  }
});