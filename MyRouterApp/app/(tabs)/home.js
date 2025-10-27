import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';


export default function HomeScreen() {
const router = useRouter();


return (
<View style={styles.container}>
<Text style={styles.title}>🏠 Página Inicial</Text>
<Text style={styles.text}>Bem-vindo ao app com Expo Router!</Text>


<Button title="Ir para Detalhes" color="#d4af37" onPress={() => router.push('/details?itemId=42')} />
</View>
);
}


const styles = StyleSheet.create({ container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' }, title: { fontSize: 24, fontWeight: 'bold', color: '#d4af37', marginBottom: 10 }, text: { fontSize: 16, color: '#fff', marginBottom: 20 } });