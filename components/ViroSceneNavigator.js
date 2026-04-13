'use strict';

import React from 'react';
import { StyleSheet } from 'react-native';
import { ViroARSceneNavigator } from './ViroARSceneNavigator';

class ViroSceneNavigator extends React.Component {
  render() {
    return (
      <ViroARSceneNavigator
        {...this.props}
        initialScene={{ scene: this.props.initialScene }}
        style={[
          this.props.style,
          styles.container
        ]}
      />
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ViroSceneNavigator;