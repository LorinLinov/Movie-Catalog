// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { COLORS } from '../theme/colors';

// import HomeScreen from '../screens/HomeScreen';
// import CatalogScreen from '../screens/CatalogScreen';
// import DetailsScreen from '../screens/DetailsScreen';
// import LoginScreen from '../screens/LoginScreen';
// import RegisterScreen from '../screens/RegisterScreen';
// import AddScreen from '../screens/AddScreen';
// import EditScreen from '../screens/EditScreen';

// const Stack = createNativeStackNavigator();

// export default function AppNavigator() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator
//         initialRouteName="Home"
//         screenOptions={{
//           headerStyle: { backgroundColor: COLORS.surface },
//           headerTintColor: COLORS.primary,
//           headerTitleStyle: { fontWeight: '700' },
//           contentStyle: { backgroundColor: COLORS.background },
//         }}
//       >
//         <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Movie Catalog' }} />
//         <Stack.Screen name="Catalog" component={CatalogScreen} options={{ title: 'Catalog' }} />
//         <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' }} />
//         <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
//         <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
//         <Stack.Screen name="Add" component={AddScreen} options={{ title: 'Add Movie' }} />
//         <Stack.Screen name="Edit" component={EditScreen} options={{ title: 'Edit Movie' }} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import AuthNavigator from './AuthNavigator';
import MainTabs from './MainTabs';
import { COLORS } from '../theme/colors';

export default function RootNavigator() {

  const { isAuthenticated } = useAuth();
  console.log('isAuthenticated:', isAuthenticated);

  // if (isLoading) {
  //   return (
  //     <View style={{ flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' }}>
  //       <ActivityIndicator size="large" color={COLORS.primary} />
  //     </View>
  //   );
  // }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainTabs /> : <AuthNavigator />}
    </NavigationContainer>
  );

}