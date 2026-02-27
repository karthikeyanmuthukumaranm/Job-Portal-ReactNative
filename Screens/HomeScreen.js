import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function HomeScreen({ navigation }) {

  const [search, setSearch] = useState("");

  const jobs = [
    {
      id: 1,
      title: "React Native Developer",
      company_name: "TechNova Solutions",
      candidate_required_location: "Chennai",
      description: "Looking for React Native developer with 0-2 years experience."
    },
    {
      id: 2,
      title: "Frontend Developer",
      company_name: "Infosys",
      candidate_required_location: "Bangalore",
      description: "Frontend developer skilled in React and JavaScript."
    }
  ];

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Find Your Dream Job</Text>

      <TextInput
        placeholder="Search jobs, skills, companies"
        style={styles.searchBox}
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>Recommended Jobs</Text>

      {filteredJobs.map((job) => (
        <TouchableOpacity
          key={job.id}
          onPress={() => navigation.navigate("JobDetails", { job })}
        >
          <View style={styles.card}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.company}>{job.company_name}</Text>
            <Text style={styles.details}>
              {job.candidate_required_location}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f2f4f7",
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  searchBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  company: {
    color: "#555",
    marginTop: 4,
  },
  details: {
    color: "#777",
    marginTop: 4,
    fontSize: 13,
  },
});