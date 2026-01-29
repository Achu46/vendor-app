import { View, Text, StyleSheet } from 'react-native';
import { useContext, useEffect } from 'react';
import { ThemeContext } from '../theme/ThemeContext';

export default function SplashScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Onboard1');
    }, 2000);
  }, []);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.brand },
      ]}
    >
      <Text style={styles.logo}>LabourBook</Text>
      <Text style={styles.tagline}>Home Service</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 34,
    fontWeight: '700',
    color: '#fff',
  },
  tagline: {
    color: '#E5F5EC',
    marginTop: 8,
  },
});
