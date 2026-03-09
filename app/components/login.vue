<template>
  <v-app>
    <v-main>
      <v-container class="fill-height pa-0" fluid>
        <v-row no-gutters class="fill-height">
          <v-col cols="12" md="6" class="d-flex align-center justify-center">
            <v-card flat class="pa-8" width="400">
              <div class="text-center mb-6">
                <v-avatar size="80" color="primary" class="mb-4">
                  <v-icon size="40" color="white">mdi-lock</v-icon>
                </v-avatar>
                <h1 class="text-h4 font-weight-bold">Bienvenido</h1>
                <p class="text-subtitle-1 text-medium-emphasis">Inicia sesión para continuar</p>
              </div>

              <v-form fast-fail @submit.prevent>
                <v-text-field
                  v-model="email"
                  label="Correo electrónico"
                  placeholder="tu@email.com"
                  variant="outlined"
                  prepend-inner-icon="mdi-email-outline"
                  :rules="emailRules"
                  class="mb-3"
                  bg-color="grey-lighten-4"
                  density="comfortable"
                  hide-details="auto"
                ></v-text-field>

                <v-text-field
                  v-model="password"
                  label="Contraseña"
                  placeholder="••••••••"
                  variant="outlined"
                  prepend-inner-icon="mdi-lock-outline"
                  :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  :type="showPassword ? 'text' : 'password'"
                  :rules="passwordRules"
                  class="mb-3"
                  bg-color="grey-lighten-4"
                  density="comfortable"
                  hide-details="auto"
                  @click:append-inner="showPassword = !showPassword"
                ></v-text-field>

                <div class="d-flex align-center justify-space-between mb-6">
                  <v-checkbox
                    v-model="remember"
                    label="Recordarme"
                    color="primary"
                    hide-details
                    density="comfortable"
                  ></v-checkbox>
                  
                  <a href="#" class="text-primary text-decoration-none">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>

                <v-btn
                  block
                  size="large"
                  color="primary"
                  :loading="loading"
                  :disabled="!isFormValid"
                  @click="handleLogin"
                  class="text-none mb-4"
                  height="48"
                >
                  Iniciar Sesión
                </v-btn>
            
                <div class="d-flex align-center mb-4">
                  <v-divider></v-divider>
                  <span class="mx-4 text-medium-emphasis">o</span>
                  <v-divider></v-divider>
                </div>

                <div class="d-flex ga-2">
                  <v-btn
                    block
                    variant="outlined"
                    color="grey-darken-1"
                    height="44"
                    @click="socialLogin('google')"
                  >
                    <v-icon left>mdi-google</v-icon>
                    Google
                  </v-btn>
                  
                  <v-btn
                    block
                    variant="outlined"
                    color="grey-darken-1"
                    height="44"
                    @click="socialLogin('github')"
                  >
                    <v-icon left>mdi-github</v-icon>
                    GitHub
                  </v-btn>
                </div>

                <div class="text-center mt-6">
                  <span class="text-medium-emphasis">¿No tienes cuenta?</span>
                  <a href="#" class="text-primary text-decoration-none font-weight-medium ml-1">
                    Regístrate
                  </a>
                </div>
              </v-form>
            </v-card>
          </v-col>

          <v-col cols="12" md="6" class="d-none d-md-flex align-center justify-center bg-primary">
            <div class="text-center text-white pa-8">
              <v-icon size="100" color="white">mdi-shield-lock</v-icon>
              <h2 class="text-h3 font-weight-bold mt-6 mb-3">¡Bienvenido de vuelta!</h2>
              <p class="text-h6 text-medium-emphasis text-white opacity-80">
                Accede a tu cuenta para gestionar<br>tus proyectos y tareas
              </p>
              
              <v-row class="mt-8" justify="center">
                <v-col cols="4">
                  <v-icon size="30" color="white">mdi-account-group</v-icon>
                  <div class="text-h5 font-weight-bold mt-2">10k+</div>
                  <div class="text-caption">Usuarios</div>
                </v-col>
                <v-col cols="4">
                  <v-icon size="30" color="white">mdi-shield-check</v-icon>
                  <div class="text-h5 font-weight-bold mt-2">100%</div>
                  <div class="text-caption">Seguro</div>
                </v-col>
                <v-col cols="4">
                  <v-icon size="30" color="white">mdi-clock-outline</v-icon>
                  <div class="text-h5 font-weight-bold mt-2">24/7</div>
                  <div class="text-caption">Soporte</div>
                </v-col>
              </v-row>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="3000">
      {{ snackbar.text }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="snackbar.show = false">Cerrar</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)
const loading = ref(false)

const snackbar = ref({
  show: false,
  text: '',
  color: 'success'
})

const emailRules = [
  v => !!v || 'Correo requerido',
  v => /.+@.+\..+/.test(v) || 'Correo inválido'
]

const passwordRules = [
  v => !!v || 'Contraseña requerida',
  v => v.length >= 6 || 'Mínimo 6 caracteres'
]

const isFormValid = computed(() => {
  return email.value && password.value && 
         emailRules.every(rule => rule(email.value) === true) &&
         passwordRules.every(rule => rule(password.value) === true)
})

const handleLogin = async () => {
  loading.value = true
  
  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Login exitoso:', {
      email: email.value,
      password: password.value,
      remember: remember.value
    })
    
    snackbar.value = {
      show: true,
      text: '¡Login exitoso! Redirigiendo...',
      color: 'success'
    }
    
    setTimeout(() => {
      console.log('Redirigiendo...')
    }, 1500)
    
  } catch (error) {
    snackbar.value = {
      show: true,
      text: 'Error al iniciar sesión',
      color: 'error'
    }
  } finally {
    loading.value = false
  }
}

const socialLogin = (provider) => {
  snackbar.value = {
    show: true,
    text: `Iniciando sesión con ${provider}...`,
    color: 'info'
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}

.bg-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.opacity-80 {
  opacity: 0.8;
}

.v-field {
  transition: all 0.3s ease;
}

.v-field:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
</style>