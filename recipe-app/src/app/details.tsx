import React from 'react'
import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { sampleRecipes } from './data/recipes'

export default function DetailsPage() {
  const { recipeIndex } = useLocalSearchParams()
  const router = useRouter()

  const index = Number(recipeIndex ?? -1)
  const recipe = sampleRecipes[index]

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Recipe not found</Text>
        <Text style={styles.link} onPress={() => router.back()}>
          Go back
        </Text>
      </View>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{recipe.name}</Text>

      <Text style={styles.heading}>Ingredients</Text>
      {recipe.ingredients?.map((ing, i) => (
        <Text key={i} style={styles.item}>• {ing}</Text>
      ))}

      <Text style={styles.heading}>Instructions</Text>
      {recipe.instructions?.map((step, i) => (
        <Text key={i} style={styles.item}>{i + 1}. {step}</Text>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  notFound: {
    fontSize: 18,
    color: '#333',
    marginBottom: 12,
  },
  link: {
    color: '#007AFF',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  heading: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  item: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
  },
})
