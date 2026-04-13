import ViroSceneNavigator from 'react-viro/components/ViroSceneNavigator';

// ⚠️ IMPORTANTE: necesitas tener una escena AR
// puedes crear una básica si no tienes una

const InitialARScene = () => {
  return null; // luego puedes poner objetos AR aquí
};

const ARSceneNavigator = (props) => {
  return (
    <ViroSceneNavigator
      initialScene={{ scene: InitialARScene }}
      style={{ flex: 1 }}
      {...props}
    />
  );
};

export default ARSceneNavigator;