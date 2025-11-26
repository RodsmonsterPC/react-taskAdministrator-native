import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Button, Text, List, Divider } from 'react-native-paper';
import globalStyles from '../styles/global';
import { useNavigation } from '@react-navigation/native';
import { gql, useQuery } from '@apollo/client';

const OBTENER_PROYECTOS = gql`
  query obtenerProyectos {
    obtenerProyectos {
      id
      nombre
    }
  }
`;

const Proyectos = () => {
  const navigation = useNavigation();

  //Apollo

  const { data, loading, error } = useQuery(OBTENER_PROYECTOS);

  if (loading) return <Text>Cargando....</Text>;

  return (
    <View
      style={[globalStyles.contenedor, { backgroundColor: '#E84347', flex: 1 }]}
    >
      <Button
        mode="contained"
        style={[globalStyles.boton, { marginTop: 30 }]}
        onPress={() => navigation.navigate('NuevoProyecto')}
      >
        Nuevo Proyecto
      </Button>

      <Text variant="titleLarge" style={globalStyles.subtitulo}>
        Selecciona un Proyecto
      </Text>

      <ScrollView>
        <List.Section style={[styles.contenido, { marginTop: 20 }]}>
          {data.obtenerProyectos.map((proyecto, index) => (
            <View key={proyecto.id}>
              <List.Item
                title={proyecto.nombre}
                onPress={() => navigation.navigate('Proyecto', proyecto)}
                right={() => null}
              />

              {/* Divider tenue entre items */}
              {index < data.obtenerProyectos.length - 1 && (
                <Divider
                  style={{
                    backgroundColor: '#e0e0e0', // línea tenue
                    height: 1,
                    marginHorizontal: 10,
                  }}
                />
              )}
            </View>
          ))}
        </List.Section>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  contenido: {
    backgroundColor: '#fff',
    marginHorizontal: '2.5%',
  },
});

export default Proyectos;
