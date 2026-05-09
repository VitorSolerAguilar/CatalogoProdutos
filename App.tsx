import React, { useState, useReducer, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Image, } from 'react-native';

const products = [
  { id: '1', name: 'Crocs de Corrida', price: 900.90, image: require('./assets/crocs.png') },
  { id: '2', name: 'Mochila', price: 100.90, image: require('./assets/mochila.png') },
  { id: '3', name: 'Óculos de Sol', price: 700.90, image: require('./assets/oculos.png') },
  { id: '4', name: 'Relógio', price: 7654.90, image: require('./assets/relogio.png') },
 ];

const favReducer = (state: any, action: any) => {
  switch (action.type) {
    case 'toggle-favorite':
      return state.includes(action.id) ? state.filter((id: string) => id !== action.id) : [...state, action.id];
    default:
      return state;
  }
};

export default function App() {
  const [filter, setFilter] = useState('');
  const [favorites, dispatch] = useReducer(favReducer, []);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    console.log('PRODUTO PESQUISADO:', filter);
  }, [filter]);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));
  const displayList = showFavorites ? favoriteProducts : filtered;

  const rows = [];
  for (let i = 0; i < displayList.length; i += 2) {
    rows.push([displayList[i], displayList[i + 1] ?? null]);
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Catálogo de Produtos</Text>
      <TextInput style={styles.input} placeholder="Buscar produto..." placeholderTextColor="#aaa" value={filter}  onChangeText={setFilter}></TextInput>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, !showFavorites && styles.tabActive]}
          onPress={() => setShowFavorites(false)}>

          <Text style={[styles.tabText, !showFavorites && styles.tabTextActive]}>Todos</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, showFavorites && styles.tabActive]}
          onPress={() => setShowFavorites(true)}>

          <Text style={[styles.tabText, showFavorites && styles.tabTextActive]}>
            Favoritos {favorites.length > 0 && `(${favorites.length})`}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ width: '100%' }} contentContainerStyle={styles.list}>
        {displayList.length === 0 && (
          <Text style={styles.empty}>Nenhum produto encontrado</Text>
        )}
        {rows.map((row, index) => (
          <View key={index} style={styles.row}>
            {row.map((item: any) =>
              item ? (
                <View key={item.id} style={styles.card}>
                  <Image source={item.image} style={styles.productImage} />
                  <TouchableOpacity
                    style={styles.favButton}
                    onPress={() => dispatch({ type: 'toggle-favorite', id: item.id })}>
                    <Text style={styles.favIcon}>
                      {favorites.includes(item.id) ? '❤️' : '🤍'}
                    </Text>
                  </TouchableOpacity>
                  <View style={styles.cardInfo}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productPrice}>R$ {item.price.toFixed(2)}</Text>
                  </View>
                </View>
              ) : (
                <View key="empty" style={{ flex: 1 }} />
              )
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4939BA',
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    width: '88%',
    backgroundColor: '#5450D6',
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 8,
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  tabs: {
    flexDirection: 'row',
    width: '88%',
    marginBottom: 16,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#5450D6',
    borderWidth: 1,
    borderColor: '#ffffff40',
  },
  tabActive: {
    backgroundColor: '#fff',
  },
  tabText: {
    color: '#ffffffaa',
  },
  tabTextActive: {
    color: '#4939BA',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#5450D6',
    borderRadius: 12,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 140,
  },
  favButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#00000040',
    borderRadius: 20,
    padding: 4,
  },
  favIcon: {
    fontSize: 18,
  },
  cardInfo: {
    padding: 10,
  },
  productName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productPrice: {
    color: '#D1C4E9',
    fontSize: 13,
  },
  empty: {
    color: '#ffffff80',
    marginTop: 40,
    fontSize: 15,
    textAlign: 'center',
  },
});