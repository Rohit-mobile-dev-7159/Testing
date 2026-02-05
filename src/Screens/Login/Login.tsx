import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../../Constant/Color';

const Login = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔹 Dummy API call on component mount
  useEffect(() => {
    const fetchDummyData = async () => {
      try {
        setLoading(true);
        await axios.get('https://jsonplaceholder.typicode.com/users/1');
      } catch {
        // handle error if needed
      } finally {
        setLoading(false);
      }
    };

    fetchDummyData();
  }, []);

  const onLogin = () => {
    if (!email || !password) {
      return;
    }
    navigation.navigate('Home');
  };

  return (
    <View testID="Login" style={styles.container}>
      <Text style={styles.heading}>
        {loading ? 'Loading...' : 'Login'}
      </Text>

      <TextInput
        testID="emailInput"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        testID="passwordInput"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity
        testID="loginButton"
        onPress={onLogin}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  button: {
    padding: 12,
    backgroundColor: colors.primary,
    borderRadius: 6,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
  },
});
