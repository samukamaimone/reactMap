import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions, Alert } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';

interface PontoTuristico {
  id: number;
  titulo: string;
  descricao: string;
  coordenada: {
    latitude: number;
    longitude: number;
  };
}

const pontosRotaET: PontoTuristico[] = [
  {
    id: 1,
    titulo: 'Nave Espacial de Varginha',
    descricao: 'A caixa d\'água em formato de nave.',
    coordenada: { latitude: -21.556708, longitude: -45.436389 },
  },
  {
    id: 2,
    titulo: 'Memorial do ET',
    descricao: 'Local dedicado à história do incidente de 1996.',
    coordenada: { latitude: -21.538420, longitude: -45.424950 },
  },
  {
    id: 3,
    titulo: 'Parque Zoobotânico',
    descricao: 'Zoológico onde criaturas estranhas foram relatadas.',
    coordenada: { latitude: -21.539000, longitude: -45.424000 },
  },
  {
    id: 4,
    titulo: 'Terreno do Jardim Andere',
    descricao: 'Local da suposta aparição e captura da criatura.',
    coordenada: { latitude: -21.554500, longitude: -45.448500 },
  },
  {
    id: 5,
    titulo: 'Hospital Regional',
    descricao: 'Local para onde a criatura teria sido levada.',
    coordenada: { latitude: -21.556000, longitude: -45.435000 },
  },
  {
    id: 6,
    titulo: 'Hospital Bom Pastor',
    descricao: 'Outro hospital envolvido nos relatos médicos.',
    coordenada: { latitude: -21.564500, longitude: -45.437000 },
  },
  {
    id: 7,
    titulo: 'Museu Municipal',
    descricao: 'Acervo histórico da cidade e referências culturais.',
    coordenada: { latitude: -21.553369, longitude: -45.432586 },
  },
  {
    id: 8,
    titulo: 'Posto Nave',
    descricao: 'Posto temático com esculturas alienígenas.',
    coordenada: { latitude: -21.550000, longitude: -45.450000 },
  },
];

export default function App() {
  const [localizacao, setLocalizacao] = useState<Location.LocationObject | null>(null);
  const [msgErro, setMsgErro] = useState<string | null>(null);
  
  const regiaoInicial: Region = {
    latitude: -21.5500,
    longitude: -45.4300,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setMsgErro('Permissão de acesso à localização foi negada.');
        Alert.alert('Permissão negada', 'Não será possível mostrar sua posição no mapa.');
        return;
      }

      let localAtual = await Location.getCurrentPositionAsync({});
      setLocalizacao(localAtual);
    })();
  }, []);

  return (
    <View style={styles.container}>
      {msgErro ? (
        <View style={styles.containerErro}>
          <Text style={styles.textoErro}>{msgErro}</Text>
        </View>
      ) : (
        <MapView
          style={styles.mapa}
          initialRegion={regiaoInicial}
          showsUserLocation={true}
        >
          {pontosRotaET.map((ponto) => (
            <Marker
              key={ponto.id}
              coordinate={ponto.coordenada}
              title={ponto.titulo}
              description={ponto.descricao}
            />
          ))}
        </MapView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapa: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  containerErro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  textoErro: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
  },
});