import React, {useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';

import AuthNavigator from './src/navigation/AuthNavigator';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <AppNavigator
          onLogout={handleLogout}
        />
      ) : (
        <AuthNavigator
          onLogin={() => setIsLoggedIn(true)}
        />
      )}
    </NavigationContainer>
  );
}

export default App;