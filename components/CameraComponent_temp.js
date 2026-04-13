import { CameraView } from 'expo-camera';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CameraComponent = () => {
  const [facing, setFacing] = useState('back');

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView style={styles.camera} facing={facing} />
      <TouchableOpacity onPress={toggleCameraFacing} style={styles.button}>
        <Text style={styles.text}>⇄</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CameraComponent;

const styles = StyleSheet.create({
  camera: { flex: 1 },
  button: {
    position: 'absolute',
    top: 20,          // 👈 ahora arriba
    right: 20,        // 👈 esquina derecha
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 8,
    borderRadius: 20,
    zIndex: 50,
  },
  text: { color: 'white', fontSize: 16 }, // más pequeño y discreto
});
