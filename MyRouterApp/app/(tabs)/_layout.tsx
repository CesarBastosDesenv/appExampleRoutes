import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';


export default function TabsLayout() {
return (
<Tabs
screenOptions={({ route }) => ({
headerShown: false,
tabBarActiveTintColor: '#d4af37',
tabBarInactiveTintColor: '#777',
tabBarStyle: { backgroundColor: '#111', borderTopColor: '#222', height: 60, paddingBottom: 5 },
tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
tabBarIcon: ({ color, size }) => {
  const iconName =
    (route.name ?? '') === 'home'
      ? 'home-outline'
      : (route.name ?? '') === 'profile'
      ? 'person-outline'
      : 'ellipse-outline';

  return <Ionicons name={iconName as any} size={size} color={color} />;
},
})}
>
<Tabs.Screen name="home" options={{ title: 'Início' }} />
<Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
</Tabs>
);
}