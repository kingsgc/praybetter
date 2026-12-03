import { Stack } from 'expo-router';
import React from 'react';

export default function MicroLessonsLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Micro Lessons',
          headerShown: false
        }} 
      />
    </Stack>
  );
}