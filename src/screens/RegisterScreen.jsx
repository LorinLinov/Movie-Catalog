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

// export default function RegisterScreen({ navigation }) {
//   const { register } = useAuth();
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const scrollRef = useRef(null);
//   const [error, setError] = useState('');

//   const scrollToBottom = (yOffset) => {
//     setTimeout(() => {
//       scrollRef.current?.scrollTo({ y: yOffset, animated: true });
//     }, 150);
//   };

//   const handleRegister = async () => {
//     if (password !== confirmPassword) {
//       setError('Passwords do not match.');
//       return;
//     }
//     const result = await register(name, email, password);
//     if (!result.success) {
//       setError(result.message);
//       return;
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
//         <ScrollView ref={scrollRef} contentContainerStyle={styles.container}>
//           <Text style={styles.title}>Create Account 🎬</Text>

//           <InputField label="Name" placeholder="John Doe" value={name} onChangeText={setName} />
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
//           />
//           <InputField
//             label="Confirm Password"
//             placeholder="••••••••"
//             secureTextEntry
//             value={confirmPassword}
//             onChangeText={setConfirmPassword}
//             onFocus={() => scrollToBottom(340)}
//             error={error}
//           />

//           <Button title="Register" onPress={handleRegister} style={{ marginTop: 8 }} />

//           <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.link}>
//             <Text style={styles.linkText}>
//               Already have an account? <Text style={styles.linkAccent}>Login</Text>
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

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Name is required';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const clearFieldError = (field) => {
    if (errors[field] || formError) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setFormError('');
    }
  };

  const handleRegister = async () => {
    setFormError('');
    if (!validate()) return;

    const result = await register(name.trim(), email.trim(), password);
    if (!result?.success) {
      setFormError(result?.message || 'Registration failed');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView ref={scrollRef} contentContainerStyle={styles.container}>
          <Text style={styles.title}>Create Account 🎬</Text>

          {formError ? (
            <Text style={styles.formError} accessibilityLiveRegion="polite">
              {formError}
            </Text>
          ) : null}

          <InputField
            label="Name"
            placeholder="John Doe"
            value={name}
            onChangeText={(val) => {
              setName(val);
              clearFieldError('name');
            }}
            error={errors.name}
          />
          <InputField
            label="Email"
            placeholder="example@mail.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={(val) => {
              setEmail(val);
              clearFieldError('email');
            }}
            error={errors.email}
          />
          <InputField
            label="Password"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={(val) => {
              setPassword(val);
              clearFieldError('password');
              clearFieldError('confirmPassword');
            }}
            onFocus={() => scrollToBottom(260)}
            error={errors.password}
          />
          <InputField
            label="Confirm Password"
            placeholder="••••••••"
            secureTextEntry
            value={confirmPassword}
            onChangeText={(val) => {
              setConfirmPassword(val);
              clearFieldError('confirmPassword');
            }}
            onFocus={() => scrollToBottom(340)}
            error={errors.confirmPassword}
          />

          <Button title="Register" onPress={handleRegister} style={{ marginTop: 8 }} />

          <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.link}>
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.linkAccent}>Login</Text>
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