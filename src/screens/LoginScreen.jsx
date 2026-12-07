import { useState, useRef } from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const scrollRef = useRef(null);
  const [error, setError] = useState('');

  const scrollToBottom = (yOffset) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: yOffset, animated: true });
    }, 150);
  };

  const handleLogin = async () => {
    const result = await login(email, password);
    if (!result.success) {
      setError(result.message);
      return;
    }

  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView ref={scrollRef} contentContainerStyle={styles.container}>
          <Text style={styles.title}>Welcome back 👋</Text>

          <InputField
            label="Email"
            placeholder="example@mail.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <InputField
            label="Password"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onFocus={() => scrollToBottom(260)}
            error={error}
          />

          <Button title="Login" onPress={handleLogin} style={{ marginTop: 8 }} />

          <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.link}>
            <Text style={styles.linkText}>
              Don't have an account? <Text style={styles.linkAccent}>Register</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { flexGrow: 1, padding: SIZES.padding, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginBottom: 28 },
  link: { marginTop: 20, alignItems: 'center' },
  linkText: { color: COLORS.textSecondary },
  linkAccent: { color: COLORS.primary, fontWeight: '700' },
});
