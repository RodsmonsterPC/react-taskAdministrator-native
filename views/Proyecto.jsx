import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, TextInput, Button, Divider, Snackbar } from 'react-native-paper';
import globalStyles from '../styles/global';
import { gql, useMutation, useQuery } from '@apollo/client';
import Tarea from '../components/Tarea';

//Crear nuevas tareas

const NUEVA_TAREA = gql`
  mutation nuevaTarea($input: TareaInput) {
    nuevaTarea(input: $input) {
      nombre
      id
      proyecto
      estado
    }
  }
`;

//Consultar las tarea del proyecto

const OBTENER_TAREAS = gql`
  query obtenerTareas($input: ProyectoIDInput) {
    obtenerTareas(input: $input) {
      id
      nombre
      estado
    }
  }
`;

const Proyecto = ({ route }) => {
  //obtener id del proyecto

  const { id } = route.params;

  //Sate del componente

  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState(null);
  const [visible, setVisible] = useState(false);

  //Apollo obtener tareas

  const skipQuery = !id;

  const { data, loading, error } = useQuery(OBTENER_TAREAS, {
    variables: {
      input: {
        proyecto: id,
      },
    },
    skip: skipQuery,
  });

  //Apollo crear tareas

  const [nuevaTarea] = useMutation(NUEVA_TAREA, {
    update(cache, { data: { nuevaTarea } }) {
      const {obtenerTareas} = cache.readQuery({
        query: OBTENER_TAREAS,
        variables: {
          input: {
            proyecto: id,
          },
        },
      });

      cache.writeQuery({
        query: OBTENER_TAREAS,
        variables: {
          input: {
            proyecto: id,
          },
        },
        data: {
          obtenerTareas: [...obtenerTareas, nuevaTarea]
        }
      });
    },
  });

  //validar y crear tareas
  const handleSubmit = async () => {
    if (nombre === '') {
      mostrarAlerta('El nombre de la tarea es obligatorio');
      return;
    }

    //almacenar en la base d edatos

    try {
      const { data } = await nuevaTarea({
        variables: {
          input: {
            nombre,
            proyecto: id,
          },
        },
      });
      setNombre('');
      mostrarAlerta('Tarea creada correctamente');

      setTimeout(() => {
        setMensaje(null);
      }, 3000);
    } catch (error) {
      mostrarAlerta(error.message);
    }
  };

  //muestra un mensjae

  const mostrarAlerta = texto => {
    setMensaje(texto);
    setVisible(true);
  };

  //si apollo esta consutlado

  if (loading) return <Text>Cargando..</Text>;

  return (
    <View
      style={[globalStyles.contenedor, { backgroundColor: '#e84347', flex: 1 }]}
    >
      {/* Formulario */}
      <View style={{ marginHorizontal: '2.5%', marginTop: 20 }}>
        <TextInput
          label="Nombre Tarea"
          mode="flat"
          style={globalStyles.input}
          onChangeText={texto => setNombre(texto)}
          value={nombre}
        />

        <Button
          mode="contained"
          style={[globalStyles.boton, { marginTop: 20 }]}
          onPress={() => handleSubmit()}
        >
          Crear Tarea
        </Button>
      </View>

      {/* Título */}
      <Text
        variant="headlineSmall"
        style={[globalStyles.subtitulo, { marginTop: 20 }]}
      >
        Tareas: {route.params.nombre}
      </Text>

      {/* Lista */}
      <ScrollView style={{ marginTop: 10 }}>
        <View style={styles.contenido}>
          {data.obtenerTareas.map((tarea, index) => (
            <View key={tarea.id}>
              <Tarea tarea={tarea} proyectoId={id} />

              {/* Divider tenue */}
              {index < data.obtenerTareas.length - 1 && (
                <Divider
                  style={{
                    backgroundColor: '#ddd',
                    height: 1,
                    marginVertical: 4,
                  }}
                />
              )}
            </View>
          ))}
        </View>
      </ScrollView>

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
  );
};

const styles = StyleSheet.create({
  contenido: {
    backgroundColor: '#fff',
    marginHorizontal: '2.5%',
  },
});

export default Proyecto;
