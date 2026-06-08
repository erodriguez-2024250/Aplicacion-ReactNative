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

const RegisterScreen = ({ navigation }) => {
    const { handleRegister, loading } = useAuth();
    const { control, handleSubmit, formState: {errors} } = useForm({
        defaultValues: {
            name: "",
            lastName: "",
            user: "",
            phone: "",
            emailOrUsername: "",
            password: ""
        }
    });

    const onSubmit = (data) => {
        try {
            await handleRegister(data);

            Alert.alert(
                "Registro exitoso",
                "Tu cuenta ha sido creada. Por favor, inicia sesión.",
                [{text: "OK", onPress: () => navigation.navigate("Login")}]
            )
        } catch (error) {
            console.error(error);
            const message = error.response?.data?.message || "Error al registrarse";
            Alert.alert("Error", message);
        }
    }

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
                        rules={{ required: "Se requiere el nombre"}}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Nombre"
                                placeholder="Ej: Juan Manuel"
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                                error={errors.name?.message}
                            />
                        )}
                        name="name"
                    />
                    <Controller
                        control={control}
                        rules={{ required: "Se requiere el apellido"}}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Apellido"
                                placeholder="Ej: Pérez Torres"
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                                error={errors.lastName?.message}
                            />
                        )}
                        name="lastName"
                    />
                    <Controller
                        control={control}
                        rules={{ required: "Se requiere el nombre de usuario"}}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Usuario"
                                placeholder="Ej: juan_perez"
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                                error={errors.user?.message}
                            />
                        )}
                        name="user"
                    />
                    <Controller
                        control={control}
                        rules={{ required: "Se requiere numero de teléfono"}}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Teléfono"
                                placeholder="12345678"
                                onChangeText={onChange}
                                value={value}
                                autoCapitalize="none"
                                error={errors.phone?.message}
                            />
                        )}
                        name="phone"
                    />
                    <Controller
                        control={control}
                        rules={{ 
                            required: "Email requerido",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Email no válido"
                            },
                        }}
                        render={({ field: { onChange, onBlur, value }}) => (
                            <Input
                                label="Email"
                                placeholder="correo@ejemplo.com"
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
                        title="Registrarse"
                        onPress={handleSubmit(onSubmit)}
                        style={styles.button}
                    />

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>¿No tienes una cuenta? </Text>
                        <Text 
                            style={styles.link}
                            onPress={() => navigation.navigate("Login")}
                        >
                            Inicia sesión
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
        paddingVertical: SPACING.xxl,
    },
    header: {
        alignItems: "center",
        marginBottom: SPACING.xl,
        marginTop: SPACING.lg,
    },
    logo: {
        height: 60,
        width: 180,
        marginBottom: SPACING.xs,
    },
    subtitle: {
        fontSize: FONT_SIZE.md,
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
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: SPACING.xl,
        paddingBottom: SPACING.xxl,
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