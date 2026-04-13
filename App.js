import { Picker } from '@react-native-picker/picker';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import ARSceneNavigator from './components/ARSceneNavigator';

const Stack = createStackNavigator();

// 🔥 Simulación de datos IoT
function simulateSensorData(location) {
  return {
    temperature: (20 + Math.random() * 10).toFixed(1),
    humidity: (40 + Math.random() * 20).toFixed(1),
    location: location,
    status: "Activo"
  };
}

function DashboardScreen({ navigation, temperature, humidity, location, status, lastUpdate, onManualUpdate, setLocation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView contentContainerStyle={styles.screen}>
        <Text style={styles.title}>Dashboard IoT</Text>

        <View style={styles.card}>
          <Text>Temperatura</Text>
          <Text>{temperature}°C</Text>
        </View>

        <View style={styles.card}>
          <Text>Humedad</Text>
          <Text>{humidity}%</Text>
        </View>

        <View style={styles.card}>
          <Text>Ubicación</Text>
          <Picker
            selectedValue={location}
            style={{ height: 50, width: 200 }}
            onValueChange={(itemValue) => setLocation(itemValue)}
          >
            <Picker.Item label="Laboratorio A" value="Laboratorio A" />
            <Picker.Item label="Laboratorio B" value="Laboratorio B" />
            <Picker.Item label="Laboratorio C" value="Laboratorio C" />
          </Picker>
        </View>

        <View style={styles.card}>
          <Text>Estado del sensor</Text>
          <Text>{status}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={onManualUpdate}>
          <Text style={styles.buttonText}>Actualizar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AR View')}>
          <Text style={styles.buttonText}>Ir a Cámara AR</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function ARScreen({ temperature, humidity, location, status }) {
  return (
    <View style={{ flex: 1 }}>
      <ARSceneNavigator temperature={temperature} humidity={humidity} location={location} status={status} />
    </View>
  );
}

export default function App() {
  const [temperature, setTemperature] = useState("0.0");
  const [humidity, setHumidity] = useState("0.0");
  const [location, setLocation] = useState("Laboratorio A");
  const [status, setStatus] = useState("Activo");
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());

  const updateData = () => {
    const data = simulateSensorData(location);
    setTemperature(data.temperature);
    setHumidity(data.humidity);
    setLocation(data.location);
    setStatus(data.status);
    setLastUpdate(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    updateData();
    const interval = setInterval(updateData, 5000);
    return () => clearInterval(interval);
  }, [location]);

  const sensorProps = useMemo(
    () => ({ temperature, humidity, location, status, lastUpdate }),
    [temperature, humidity, location, status, lastUpdate]
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerStyle: styles.header, headerTintColor: '#FFF' }}>
          <Stack.Screen name="Dashboard">
            {(props) => (
              <DashboardScreen
                {...props}
                {...sensorProps}
                onManualUpdate={updateData}
                setLocation={setLocation}
              />
            )}
          </Stack.Screen>
          <Stack.Screen name="AR View">
            {(props) => <ARScreen {...props} {...sensorProps} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#0F172A' },
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  screen: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold' },
  card: { backgroundColor: '#FFF', padding: 15, marginBottom: 10 },
  button: { backgroundColor: 'blue', padding: 15, marginTop: 10 },
  buttonText: { color: '#FFF', textAlign: 'center' },
});
