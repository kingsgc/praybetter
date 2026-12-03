import { Stack } from 'expo-router';
import React from 'react';

export default function MotivationModeLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Motivation Mode',
          headerShown: false
        }} 
      />
    </Stack>
  );
}