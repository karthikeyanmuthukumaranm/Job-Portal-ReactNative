import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function SavedJobsScreen({ route }) {

  const savedJobs = route?.params?.savedJobs || [];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Saved Jobs</Text>

      {savedJobs.length === 0 ? (
        <Text>No jobs selected.</Text>
      ) : (
        <FlatList
          data={savedJobs}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.title}</Text>
              <Text>{item.company_name}</Text>
              <Text>{item.candidate_required_location}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f4f7"
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  title: {
    fontWeight: "bold"
  }
});