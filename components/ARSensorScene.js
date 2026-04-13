import { Viro3DObject, ViroARScene, ViroFlexView, ViroText } from 'react-viro';

const ARSensorScene = ({ temperature, humidity, location, status }) => {
  return (
    <ViroARScene>
      {/* Panel flotante con datos */}
      <ViroFlexView
        style={{ flexDirection: 'column', backgroundColor: '#000000aa', padding: 0.1 }}
        width={2}
        height={1}
        position={[0, 0, -2]}
      >
        <ViroText text={`Temp: ${temperature}°C`} style={{ color: 'white', fontSize: 30 }} />
        <ViroText text={`Hum: ${humidity}%`} style={{ color: 'white', fontSize: 30 }} />
        <ViroText text={`Ubicación: ${location}`} style={{ color: 'white', fontSize: 25 }} />
        <ViroText text={`Estado: ${status}`} style={{ color: 'white', fontSize: 25 }} />
      </ViroFlexView>

      {/* Modelo 3D del sensor */}
      <Viro3DObject
        source={require('./res/sensor.glb')}   // ✅ ruta corregida
        position={[0, -0.5, -2]}
        scale={[0.2, 0.2, 0.2]}
        type="GLB"
      />
    </ViroARScene>
  );
};

export default ARSensorScene;
