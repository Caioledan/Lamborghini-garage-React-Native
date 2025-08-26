import { StyleSheet, View } from 'react-native';
import { Garage } from './src/screens/Garage/Garage';

export default function App() {
  return (
    <View style={styles.container}>
      <Garage/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
