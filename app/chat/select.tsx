import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
 
const categories = [
    { id: 'Movies', name: 'Filmes', icon: '🌍' },
    { id: 'Series', name: 'Séries', icon: '📺' },
    { id: 'Games', name: 'Jogos', icon: '🎮' },
];
 
export default function Select() {
    const router = useRouter();
 
    const handleCategorySelect = (categoryId: string) => {
        router.push(`/chat/room?category=${categoryId}`);
    };
 
    return (
        <SafeAreaView style={styles.container}>
            {/* Botão Sair / Voltar */}
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={24} color="#B25B3E" />
                <Text style={styles.backText}>sair</Text>
            </TouchableOpacity>
 
            {/* Cabeçalho com Logo */}
            <View style={styles.header}>
                <Image
                    source={require('../../assets/topicloop.png')} // ✅ Corrigido
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.subtitle}>Qual seu interesse?</Text>{/* ✅ Typo corrigido */}
            </View>
 
            {/* Lista de Categorias */}
            <View style={styles.categoryList}>
                {categories.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.categoryCard}
                        onPress={() => handleCategorySelect(item.id)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.categoryIcon}>{item.icon}</Text>
                        <Text style={styles.categoryName}>{item.name}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </SafeAreaView>
    );
}
 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000', // fundo preto
        paddingHorizontal: 30,
    },

    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
    },

    backText: {
        color: '#FFD600', // amarelo
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 5,
    },

    header: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 40,
    },

    logo: {
        width: 200,
        height: 200,
    },

    brandText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF', // branco
        marginTop: 10,
    },

    subtitle: {
        fontSize: 18,
        color: '#FFD600', // amarelo
        fontWeight: '600',
        marginTop: 10,
    },

    categoryList: {
        gap: 20,
    },

    categoryCard: {
        flexDirection: 'row',
        alignItems: 'center',

        borderWidth: 1,
        borderColor: '#FFD600',

        borderRadius: 20,

        paddingVertical: 15,
        paddingHorizontal: 25,

        backgroundColor: '#111111',

        // substitui shadow*
        boxShadow:
          '0px 2px 8px rgba(255,214,0,0.10)',
    },

    categoryIcon: {
        fontSize: 30,
        marginRight: 40,
    },

    categoryName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
});