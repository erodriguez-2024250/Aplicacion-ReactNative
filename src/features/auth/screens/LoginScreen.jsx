import { 
    View, 
    Text, 
    StyleSheet, 
    Image, 
    KeyboardAvoidingView, 
    Platform, 
    Alert,
    ScrollView
} from 'react-native';

import { useForm, Controller } from 'react-hook-form';
import { COLORS, SPACING, FONT_SIZE } from '../../../shared/constants/theme';
import Input from '../../../shared/components/common/Input';
import Button from '../../../shared/components/common/Button';
import { useAuth } from '../hooks/useAuth';

import kinalSportsLogo from '../../../../assets/kinal_sport.png';

const LoginScreen = ({ navigation }) => {
    const { handleLogin, loading } = useAuth();
    const { control, handleSubmit, formState: {errors} } = useForm({
        defaultValues: {
            emailOrUsername: "",
            password: ""
        }
    });

    const onSubmit = (data) => {
        try {
            await handleLogin(data);
        } catch (error) {
            console.error(error);
            const message = error.response?.data?.message || "Error al iniciar sesión";
            Alert.alert("Error", message);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Image 
                        source={kinalSportsLogo} 
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.subtitle}>Bienvenido de nuevo</Text>
                </View>

                <View style={styles.form}>
                    <Controller
                        control={control}
                        rules={{ required: "Email o usuario requerido"}}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Email o usuario"
                                placeholder="correo@ejemplo.com o usuario"
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                                error={errors.emailOrUsername?.message}
                            />
                        )}
                        name="emailOrUsername"
                    />
                    <Controller
                        control={control}
                        rules={{ required: "Se requiere la contraseña"}}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Contraseña"
                                placeholder="********"
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                                error={errors.password?.message}
                            />
                        )}
                        name="password"
                    />

                    <Button
                        title="Iniciar sesión"
                        onPress={handleSubmit(onSubmit)}
                        style={styles.button}
                    />

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>¿No tienes una cuenta? </Text>
                        <Text 
                            style={styles.link}
                            onPress={() => navigation.navigate("Register")}
                        >
                            Regístrate
                        </Text>
                        
                    </View>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.xl,
        justifyContent: "center",
    },
    header: {
        alignItems: "center",
        marginBottom: SPACING.xxl,
    },
    logo: {
        height: 80,
        width: 200,
        marginBottom: SPACING.sm,
    },
    subtitle: {
        fontSize: FONT_SIZE.lg,
        color: COLORS.secondary,
        marginTop: SPACING.sm,
    },
    form: {
        width: "100%",
    },
    button: {
        marginTop: SPACING.lg,
        backgroundColor: COLORS.primary,
        padding: SPACING.md,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: SPACING.md,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: SPACING.xl,
    },
    footerText: {
        fontSize: FONT_SIZE.md,
        color: COLORS.textLight,
    },
    link: {
        fontSize: FONT_SIZE.md,
        color: COLORS.primary,
        fontWeight: "700",
    },
});

export default LoginScreen;