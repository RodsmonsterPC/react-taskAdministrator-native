import React, { useState } from 'react';
import { View } from 'react-native';
import { Text, TextInput, Button,  Snackbar } from 'react-native-paper';
import globalStyles from '../styles/global';
import { useNavigation } from '@react-navigation/native';

//Apollo
import { gql, useMutation } from '@apollo/client';

const NUEVA_CUENTA = gql`
mutation crearUsuario($input: UsuarioInput){
  crearUsuario(input: $input)
}
`

const CrearCuenta = () => {

  const navigation = useNavigation()

  //Mutationd e apollo

  const [crearUsuario] = useMutation(NUEVA_CUENTA);

  //State dek formulario

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [mensaje, setMensaje] = useState(null);
   // Snackbar
  const [visible, setVisible] = useState(false);

  //Cuando el usuario presiona en crear cuenta

  const handleSubmit = async () => {
    //validar

    if (nombre === '' || email === '' || password === '') {
       mostrarAlerta('Todos los campos son obligatorios');
      return;
    }

    //password al menos 6 caracteres

    if(password.length < 6) {
        mostrarAlerta("El password debe ser de al menos 6 caracteres")
        return;
    }

    //guardar el usuario

    try {
      const {data} = await crearUsuario({
        variables: {
          input: {
            nombre,
            email,
            password
          }
        }
      })

      mostrarAlerta(data.crearUsuario)

      navigation.navigate('Login')

    } catch (error) {
      mostrarAlerta(error.message)
    }
  };


  //muestra un mensjae

  const mostrarAlerta = (texto) => {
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

        {/* Nombre */}
        <TextInput
          label="Nombre"
          mode="flat"
          autoCapitalize="none"
          autoCorrect={false}
          style={globalStyles.input}
          onChangeText={texto => setNombre(texto)}
        />

        {/* Email */}
        <TextInput
          label="Email"
          mode="flat"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          style={globalStyles.input}
          onChangeText={texto => setEmail(texto)}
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
          Crear Cuenta
        </Button>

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

export default CrearCuenta;
