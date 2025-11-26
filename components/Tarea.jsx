import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Text, TouchableRipple } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import { gql, useMutation } from '@apollo/client';

const ACTUALIZAR_TAREA = gql`
  mutation actualizarTarea($id: ID!, $input: TareaInput, $estado: Boolean) {
    actualizarTarea(id: $id, input: $input, estado: $estado) {
      nombre
      id
      proyecto
      estado
    }
  }
`;

const ELIMINAR_TAREA = gql`
  mutation eliminarTarea($id: ID!) {
    eliminarTarea(id: $id)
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

const Tarea = ({ tarea, proyectoId }) => {
  //apolo
  const [actualizarTarea] = useMutation(ACTUALIZAR_TAREA);
  const [eliminarTarea] = useMutation(ELIMINAR_TAREA, {
    update(cache){
        const {obtenerTareas} = cache.readQuery({
            query: OBTENER_TAREAS,
            variables:{
                input: {
                    proyecto: proyectoId
                }
            }
        })

        cache.writeQuery({
            query: OBTENER_TAREAS,
              variables:{
                input: {
                    proyecto: proyectoId
                }
            },
            data: {
                obtenerTareas: obtenerTareas.filter(tareaActual => tareaActual.id !== tarea.id)
            }
        })
    }
  });

  const [estado, setEstado] = useState();

  //Cambia el estado de una tarea a compleo o incompleto

  const cambiarEstado = async () => {
    //obtener el id, nombre y estado de la tarea

    const { id, nombre, estado } = tarea;

    try {
      const { data } = await actualizarTarea({
        variables: {
          id,
          input: {
            nombre: nombre,
          },
          estado: !estado,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  //Dialogo de eliminar o no una tarea

  const mostrarEliminar = () => {
    Alert.alert('Eliminar Tarea', '¿Deseas eliminar esta tarea?', [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Confirmar',
        onPress: () => eliminarTareaDB(),
      },
    ]);
  };

  //Eliminar tarea de la base de datos

  const eliminarTareaDB = async () => {
    const { id } = tarea;

    try {

        const {data} = await eliminarTarea({
            variables: {
                id
            }
        })
    } catch (error) {
        console.log(error)
    }
  };

  return (
    <TouchableRipple
      onPress={() => cambiarEstado()}
      onLongPress={() => mostrarEliminar()}
      rippleColor="rgba(0, 0, 0, 0.1)"
      style={{
        paddingVertical: 12,
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Nombre de la tarea */}
        <Text style={{ fontSize: 16 }}>{tarea.nombre}</Text>

        {/* Icono según estado */}
        <Icon
          name="checkmark-circle-outline"
          size={32}
          color={tarea.estado ? 'green' : '#E1E1E1'}
        />
      </View>
    </TouchableRipple>
  );
};

export default Tarea;
