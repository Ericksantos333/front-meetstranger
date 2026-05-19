import { Text, View, Alert, KeyboardAvoidingView, Platform, Image } from 'react-native';
import React, {useState} from 'react';
import {useRouter} from 'expo-router';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { loginStyles as styles } from '../../styles/screens/loginStyles';
 
// import { useAuth} from '../../hooks/useAuth';
 
export default function Login() {
    const router = useRouter();
    //const {Login} = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, _setLoading] = useState (false);
    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Erro', 'Por Favor, preencha todos os campos.');
            return;
        }
        try {
            // const sucess = await Login(email, password);
            // if (success) {
            // } else {
            // Alert.alert('Error', 'credenciais invalidas. tente novamente.');
            // }
            router.replace('/home');
        } catch (error) {
            Alert.alert('erro', 'ocorreu um erro ao tentar fazer login. tente novamente.')
        }
    };
return (
    <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === "android" ? -85 : 0}
        >
            <View style={styles.content}>
                <Image source={require('../../assets/topicloop.png')} style={styles.logo} resizeMode='contain'/>
                <Text style={styles.title}>Bem-vindo ao app Topicloop!</Text>
                <Text style={styles.subtitle}>Faça login para continuar</Text>
                <View style={styles.inputContainer}>
                    <Input
                    label='Email'
                    value={email}
                    onChangeText={setEmail}
                    keyboardType='email-address'
                    autoCapitalize='none'
                    placeholder='seu@email.com'
                    />
                    <Input
                    label='Senha'
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholder='********'
                    />
                    <Button
                    title='criar conta'
                    onPress={handleLogin}
                    disabled={loading}
                    style={styles.loginButton}
                    />
                    <Button
                    title='criar conta'
                    onPress={() => router.push('/auth/register')}
                    variant='outline'
                    />
                </View>
            </View>
        </KeyboardAvoidingView>
);
}