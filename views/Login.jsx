import React, { useState } from 'react';
import { View } from 'react-native';
import { Text, TextInput, Button, Snackbar } from 'react-native-paper';
import globalStyles from '../styles/global';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

//Apollo

import {gql, useMutation} from '@apollo/client'

const AUTENTICAR_USUARIO = gql`
mutation autenticarUsuario($input: AutenticarInput) {
  autenticarUsuario(input: $input) {
    token
  }
}

`


const Login = () => {
  //State dek formulario

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [mensaje, setMensaje] = useState(null);
  // Snackbar
  const [visible, setVisible] = useState(false);
  //React navigation
  const navigation = useNavigation();

  //Mutation de apollo

  const [autenticarUsuario] = useMutation(AUTENTICAR_USUARIO)

  //Cuando el usuario presiona inicar sesion

  const handleSubmit = async () => {
    //validar

    if (email === '' || password === '') {
      mostrarAlerta('Todos los campos son obligatorios');
      return;
    }

    try {

      //autenticar usuario

      const {data} = await autenticarUsuario({
        variables: {
          input: {
            email,
            password
          }
        }
      })


      const {token} = data.autenticarUsuario
      
      //Colocar token storage

      await AsyncStorage.setItem('token', token)

      navigation.navigate("Proyectos")
    } catch (error) {
      mostrarAlerta(error.message)
    }
  };

  //muestra un mensjae

  const mostrarAlerta = texto => {
    setMensaje(texto);
    setVisible(true);
  };

  return (
    <View
      style={[globalStyles.contenedor, { backgroundColor: '#e84347', flex: 1 }]}
    >
      <View style={globalStyles.contenido}>
        {/* Título */}
        <Text variant="headlineLarge" style={globalStyles.titulo}>
          UpTask
        </Text>

        {/* Email */}
        <TextInput
          label="Email"
          mode="flat"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          style={globalStyles.input}
          onChangeText={texto => setEmail(texto.toLowerCase())}
          value={email}
        />

        {/* Password */}
        <TextInput
          label="Password"
          mode="flat"
          secureTextEntry
          style={globalStyles.input}
          onChangeText={texto => setPassword(texto)}
        />

        {/* Botón */}
        <Button
          mode="contained"
          style={globalStyles.boton}
          onPress={() => handleSubmit()}
        >
          Iniciar Sesión
        </Button>

        {/* Enlace */}
        <Text
          style={globalStyles.enlace}
          onPress={() => navigation.navigate('CrearCuenta')}
        >
          Crear Cuenta
        </Text>

        {/* Snackbar */}
        <Snackbar
          visible={visible}
          onDismiss={() => setVisible(false)}
          duration={3000}
          action={{
            label: 'OK',
            onPress: () => setVisible(false),
          }}
        >
          {mensaje}
        </Snackbar>
      </View>
    </View>
  );
};

export default Login;
