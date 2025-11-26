import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './views/Login';
import CrearCuenta from './views/CrearCuenta';
import Proyectos from './views/Proyectos.jsx'
import NuevoProyecto from './views/NuevoProyecto.jsx'
import Proyecto from './views/Proyecto.jsx'
import { ApolloProvider } from '@apollo/client';
import client from './config/apollo.js';

const Stack = createNativeStackNavigator();



function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <ApolloProvider client={client}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
      </ApolloProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ title: 'Iniciar Sesión', headerShown: false }}
        />
        <Stack.Screen
          name="CrearCuenta"
          component={CrearCuenta}
          options={{
            title: 'Crear Cuenta',
            headerStyle: {
              backgroundColor: '#28303b',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerTitleAlign: 'center',
          }}
        />

         <Stack.Screen
          name="Proyectos"
          component={Proyectos}
          options={{
            title: 'Proyectos',
            headerStyle: {
              backgroundColor: '#28303b',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerTitleAlign: 'center',
          }}
        />

        
         <Stack.Screen
          name="NuevoProyecto"
          component={NuevoProyecto}
          options={{
            title: 'Nuevo Proyecto',
            headerStyle: {
              backgroundColor: '#28303b',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerTitleAlign: 'center',
          }}
        />

         <Stack.Screen
          name="Proyecto"
          component={Proyecto}
          options={ ({route}) => ({
            title: route.params.nombre,
            headerStyle: {
              backgroundColor: '#28303b',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerTitleAlign: 'center',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
