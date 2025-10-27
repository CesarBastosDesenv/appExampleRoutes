import { View, Text, StyleSheet, Image } from 'react-native';


export default function ProfileScreen() {
return (
<View style={styles.container}>
<Image source={{ uri: 'https://i.pravatar.cc/100?img=12' }} style={styles.avatar} />
<Text style={styles.title}>👤 Perfil do Usuário</Text>
<Text style={styles.text}>Nome: César Bastos</Text>
<Text style={styles.text}>Cargo: Desenvolvedor Mobile</Text>
</View>
);
}


const styles = StyleSheet.create({ container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' }, title: { fontSize: 22, fontWeight: 'bold', color: '#d4af37', marginBottom: 10 }, text: { fontSize: 16, color: '#fff' }, avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 } });