import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import RecipeList from '../components/RecipeList'; 
import { sampleRecipes } from '../data/recipes'

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <RecipeList recipes={sampleRecipes} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
});
