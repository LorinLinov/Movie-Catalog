// import { useState, useRef } from 'react';
// import {
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import InputField from '../components/InputField';
// import Button from '../components/Button';
// import { useAuth } from '../hooks/useAuth';
// import { COLORS, SIZES } from '../theme/colors';

// export default function LoginScreen({ navigation }) {
//   const { login } = useAuth();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const scrollRef = useRef(null);
//   const [error, setError] = useState('');

//   const scrollToBottom = (yOffset) => {
//     setTimeout(() => {
//       scrollRef.current?.scrollTo({ y: yOffset, animated: true });
//     }, 150);
//   };

//   const handleLogin = async () => {
//     const result = await login(email, password);
//     if (!result.success) {
//       setError(result.message);
//       return;
//     }

//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
//         <ScrollView ref={scrollRef} contentContainerStyle={styles.container}>
//           <Text style={styles.title}>Welcome back 👋</Text>

//           <InputField
//             label="Email"
//             placeholder="example@mail.com"
//             autoCapitalize="none"
//             keyboardType="email-address"
//             value={email}
//             onChangeText={setEmail}
//           />
//           <InputField
//             label="Password"
//             placeholder="••••••••"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//             onFocus={() => scrollToBottom(260)}
//             error={error}
//           />

//           <Button title="Login" onPress={handleLogin} style={{ marginTop: 8 }} />

//           <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.link}>
//             <Text style={styles.linkText}>
//               Don't have an account? <Text style={styles.linkAccent}>Register</Text>
//             </Text>
//           </TouchableOpacity>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: COLORS.background },
//   container: { flexGrow: 1, padding: SIZES.padding, justifyContent: 'center' },
//   title: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginBottom: 28 },
//   link: { marginTop: 20, alignItems: 'center' },
//   linkText: { color: COLORS.textSecondary },
//   linkAccent: { color: COLORS.primary, fontWeight: '700' },
// });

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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const scrollRef = useRef(null);

  const scrollToBottom = (yOffset) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: yOffset, animated: true });
    }, 150);
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleEmailChange = (value) => {
    setEmail(value);
    if (errors.email || formError) {
      setErrors((prev) => ({ ...prev, email: undefined }));
      setFormError('');
    }
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    if (errors.password || formError) {
      setErrors((prev) => ({ ...prev, password: undefined }));
      setFormError('');
    }
  };

  const handleLogin = async () => {
    setFormError('');
    if (!validate()) return;

    const result = await login(email.trim(), password);
    if (!result?.success) {
      setFormError('Invalid email or password');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView ref={scrollRef} contentContainerStyle={styles.container}>
          <Text style={styles.title}>Welcome back 👋</Text>

          {formError ? (
            <Text style={styles.formError} accessibilityLiveRegion="polite">
              {formError}
            </Text>
          ) : null}

          <InputField
            label="Email"
            placeholder="example@mail.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={handleEmailChange}
            error={errors.email}
          />
          <InputField
            label="Password"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={handlePasswordChange}
            onFocus={() => scrollToBottom(260)}
            error={errors.password}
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
  formError: {
    color: COLORS.error || '#D92D20',
    marginBottom: 12,
    fontWeight: '600',
  },
  link: { marginTop: 20, alignItems: 'center' },
  linkText: { color: COLORS.textSecondary },
  linkAccent: { color: COLORS.primary, fontWeight: '700' },
});