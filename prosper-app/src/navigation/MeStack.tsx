import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MeStackParamList } from './types';
import { MeScreen } from '../screens/me/MeScreen';
import {
  ProfileScreen,
  PersonalInfoScreen,
  IDDocumentsScreen,
  AddIDDocumentScreen,
  AppointmentRecordsScreen,
  AppointmentDetailScreen,
  PreAuthRecordsScreen,
  PreAuthDetailScreen,
  ClaimRecordsScreen,
  ClaimDetailScreen,
  DownloadDocumentsScreen,
  FavoriteHospitalsScreen,
  FeedbackScreen,
  SettingsScreen,
  AboutScreen,
  FAQScreen,
  SwitchCardScreen,
} from '../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator<MeStackParamList>();

export const MeStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MeMain" component={MeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="PersonalInfo" component={PersonalInfoScreen} />
      <Stack.Screen name="IDDocuments" component={IDDocumentsScreen} />
      <Stack.Screen name="AddIDDocument" component={AddIDDocumentScreen} />
      <Stack.Screen name="AppointmentRecords" component={AppointmentRecordsScreen} />
      <Stack.Screen name="AppointmentDetail" component={AppointmentDetailScreen} />
      <Stack.Screen name="PreAuthRecords" component={PreAuthRecordsScreen} />
      <Stack.Screen name="PreAuthDetail" component={PreAuthDetailScreen} />
      <Stack.Screen name="ClaimRecords" component={ClaimRecordsScreen} />
      <Stack.Screen name="ClaimDetail" component={ClaimDetailScreen} />
      <Stack.Screen name="DownloadDocuments" component={DownloadDocumentsScreen} />
      <Stack.Screen name="FavoriteHospitals" component={FavoriteHospitalsScreen} />
      <Stack.Screen name="Feedback" component={FeedbackScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="FAQ" component={FAQScreen} />
      <Stack.Screen name="SwitchCard" component={SwitchCardScreen} />
    </Stack.Navigator>
  );
};
