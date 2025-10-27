import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';


export default function DetailsScreen() {
const router = useRouter();
const { itemId } = useLocalSearchParams();


return (
<View style={styles.container}>
<Text style={styles.title}>📄 Detalhes</Text>
<Text style={styles.text}>ID recebido: {itemId}</Text>
<Button title="Voltar" color="#d4af37" onPress={() => router.back()} />
</View>
);
}


const styles = StyleSheet.create({ container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' }, title: { fontSize: 24, fontWeight: 'bold', color: '#d4af37', marginBottom: 10 }, text: { fontSize: 16, color: '#fff', marginBottom: 20 } });