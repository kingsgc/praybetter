import { Stack } from 'expo-router';
import React from 'react';

export default function KhushuBoosterLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Khushu\' Booster',
          headerShown: false
        }} 
      />
    </Stack>
  );
}