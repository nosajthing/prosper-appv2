import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MessagesStackParamList } from './types';
import { MessagesScreen } from '../screens/messages/MessagesScreen';
import { NotificationDetailScreen } from '../screens/messages/NotificationDetailScreen';

const Stack = createNativeStackNavigator<MessagesStackParamList>();

export const MessagesStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MessagesMain" component={MessagesScreen} />
      <Stack.Screen name="NotificationDetail" component={NotificationDetailScreen} />
    </Stack.Navigator>
  );
};
