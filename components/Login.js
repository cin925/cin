import { Text, View, StyleSheet, TextInput, TouchableOpacity} from 'react-native';
import { useState } from 'react';

export default function Login({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function validar() {
    if (!usuario || !senha) {
      setErro('Preenche os campos');
      return;
    }

    if (senha.length < 8) {
      setErro('Senha curta');
      return;
    }

    setErro('');
    alert('Logado');
  }

  return (
    <View style={styles.main}>
    <View style={styles.container}>
      <View style={styles.LogarContainer}>
        <Text style={styles.Logar}>Login</Text>
      </View>

      <View style={styles.inputsContainer}>
        <Text style={styles.text}>Usuário ou E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail ou usuário"
          value={usuario}
          onChangeText={setUsuario}
        />

        <Text style={styles.text}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        {erro ? <Text style={{color: 'red'}}>{erro}</Text> : null}

      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={validar}>
          <Text style={styles.touchableText}>Entrar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
          <Text style={styles.NaoPossui}>Não possui uma conta?</Text>
        </TouchableOpacity>
      </View>

    </View>
    </View>
  );
}
const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
    padding: 8,
  },
  container: {
    height: '70%',
    alignItems: 'center',
    paddingLeft: 8,
    paddingRight: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  LogarContainer: {
    padding: 20,
    height: '10%',
    width: '100%',
    justifyContent: 'center',
  },
  Logar: {
    fontSize: 24,
    fontWeight: 600,
  },
  inputsContainer: {
    padding: 10,
    width: '100%',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
  },
  input: {
    padding: 10,
    backgroundColor: '#e6e6e6',
    color: '#000',
    borderRadius: 10,
  },
  NaoPossui: {
    width: '100%',
    color: '#2798d9',
    fontSize: 16,
  },
  buttonContainer: {
    alignItems: 'center',
    height: '15%',
    width: '100%',
  },
  button: {
    padding: 12,
    width: '60%',
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#146eff',
  },
  touchableText: {
    fontSize: 16,
    fontWeight: 600,
  },
});