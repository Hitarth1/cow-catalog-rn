import React from 'react';
import {CowProvider} from './src/context/CowContext';
import AppNavigator from './src/navigation/AppNavigator';

const App: React.FC = () => {
  return (
    <CowProvider>
      <AppNavigator />
    </CowProvider>
  );
};

export default App;
