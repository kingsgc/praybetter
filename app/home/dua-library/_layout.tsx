import { Stack } from 'expo-router';
import React from 'react';

export default function DuaLibraryLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Dua Library',
          headerShown: false
        }} 
      />
    </Stack>
  );
}