import { Text, View, StyleSheet, TextInput, TouchableOpacity} from 'react-native';
import { useState } from 'react';

export default function Cadastro({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [erro, setErro] = useState('');

  function validarEmail(email) {
    return email.includes('@') && email.includes('.com');
  }
  function validar() {
    if (!usuario || !email || !senha || !confirmar) {
      setErro('Preencha todos os campos');
      return;
    }

    if (!validarEmail(email)) {
      setErro('E-mail inválido');
      return;
    }

    if (senha.length < 8) {
      setErro('Senha muito curta, minimo de 8 letras');
      return;
    }

    if (senha !== confirmar) {
      setErro('Ambas as senhas não batem');
      return;
    }

    setErro('');
    alert('Cadastro realizado!');
  }

  return (
    <View style={styles.main}>
    <View style={styles.container}>
      <View style={styles.cadastrarContainer}>
        <Text style={styles.cadastrar}>Cadastrar</Text>
      </View>

      <View style={styles.inputsContainer}>

        <Text style={styles.text}>Usuario</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o usuário"
          value={usuario}
          onChangeText={setUsuario}
        />

        <Text style={styles.text}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.text}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

        <Text style={styles.text}>Confirmar</Text>
          <TextInput
            style={styles.input}
            placeholder="Confirme sua senha"
            secureTextEntry
            value={confirmar}
            onChangeText={setConfirmar}
          />
        {erro ? <Text style={{color: 'red'}}>{erro}</Text> : null}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={validar}>
              <Text style={styles.touchableText}>Cadastrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.jaTem}>Já tem uma conta?</Text>
            </TouchableOpacity>
          </View>


      </View>

    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    height: '100%',
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 25,
    backgroundColor: '#fff',
  },
  cadastrarContainer: {
    padding: 20,
    height: '10%',
    width: '100%',
    justifyContent: 'center',
  },
  cadastrar: {
    color: '#000',
    fontSize: 24,
    fontWeight: 600,
  },
  inputsContainer: {
    padding: 20,
    justifyContent: 'space-between',
    height: '70%',
    width: '100%',
  },
  text: {
    color:'#000',
    fontSize: 24,
  },
  input: {
    padding: 10,
    backgroundColor: '#e6e6e6',
    color: '#000',
    borderRadius: 10,
  },
  jaTem: {
    width: '100%',
    textAlign: 'right',
    color: '#2798d9',
    fontSize: 16,
  },
  buttonContainer: {
    padding: 20,
    alignItems: 'center',
    height: '15%',
    width: '100%',
    gap: 20,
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
