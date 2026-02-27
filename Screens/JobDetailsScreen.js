import { ScrollView, Text, StyleSheet } from 'react-native';

export default function JobDetailsScreen({ route }) {

  const { job } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{job.title}</Text>
      <Text style={styles.company}>{job.company_name}</Text>
      <Text style={styles.location}>{job.candidate_required_location}</Text>

      <Text style={styles.section}>Job Details</Text>
      <Text style={styles.description}>
        {job.description.replace(/<[^>]+>/g, '')}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ padding:15 },
  title:{ fontSize:20, fontWeight:'bold' },
  company:{ marginTop:5, fontWeight:'600' },
  location:{ color:'#666', marginTop:2 },
  section:{ fontSize:18, fontWeight:'bold', marginTop:20 },
  description:{ marginTop:10, fontSize:14, lineHeight:22 }
});