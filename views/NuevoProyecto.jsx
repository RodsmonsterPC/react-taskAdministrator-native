import React, { useState } from 'react';
import { View } from 'react-native';
import { Text, TextInput, Button, Snackbar } from 'react-native-paper';
import globalStyles from '../styles/global';

//Apollo

import { gql, useMutation } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';

const NUEVO_PROYECTO = gql`
  mutation nuevoProyecto($input: ProyectoInput!) {
    nuevoProyecto(input: $input) {
      nombre
      id
    }
  }
`;

//Actualizar el cache

const OBTENER_PROYECTOS = gql`
  query obtenerProyectos {
    obtenerProyectos {
      id
      nombre
    }
  }
`;

const NuevoProyecto = () => {


  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState(null);


  const navigation = useNavigation()

  //apollo

  const [nuevoProyecto] = useMutation(NUEVO_PROYECTO, {
    update(cache, {data: {nuevoProyecto}}){
        const {obtenerProyectos} = cache.readQuery({query: OBTENER_PROYECTOS})
        cache.writeQuery({
            query: OBTENER_PROYECTOS,
            data: {obtenerProyectos: obtenerProyectos.concat([nuevoProyecto])}
        })
    }
  })

  // Snackbar
  const [visible, setVisible] = useState(false);

  //validar crear proyecto

  const handleSubmit = async () => {
    if (nombre === '') {
      mostrarAlerta('El nombre del Proyecto es Obligatorio');
      return;
    }

    //Guardar el proyecto en la base de datos

    try {

        const {data} = await nuevoProyecto({
            variables: {
                input: {
                    nombre
                }
            }
        })
      
        mostrarAlerta('Proyecto creado correctamente')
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
      style={[globalStyles.contenedor, { backgroundColor: '#E84347', flex: 1 }]}
    >
      <View style={globalStyles.contenido}>
        {/* H1 → Text variant */}
        <Text variant="headlineMedium" style={globalStyles.subtitulo}>
          Nuevo Proyecto
        </Text>

        {/* Form + Item + Input → TextInput */}
        <TextInput
          label="Nombre del Proyecto"
          mode="flat"
          style={globalStyles.input}
          onChangeText={texto => setNombre(texto)}
        />

        {/* Button */}
        <Button
          mode="contained"
          style={[globalStyles.boton, { marginTop: 30 }]}
          onPress={() => handleSubmit()}
        >
          Crear Proyecto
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

export default NuevoProyecto;
