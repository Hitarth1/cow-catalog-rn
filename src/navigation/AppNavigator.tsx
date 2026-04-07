// App navigation setupimport React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import CowListScreen from '../screens/CowListScreen';
import CowDetailScreen from '../screens/CowDetailScreen';
import AddCowScreen from '../screens/AddCowScreen';

export type RootStackParamList = {
  CowList: undefined;
  CowDetail: {cowId: string};
  AddCow: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, 
        }}>
        <Stack.Screen name="CowList" component={CowListScreen} />
        <Stack.Screen name="CowDetail" component={CowDetailScreen} />
        <Stack.Screen
          name="AddCow"
          component={AddCowScreen}
          options={{animation: 'slide_from_bottom'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
