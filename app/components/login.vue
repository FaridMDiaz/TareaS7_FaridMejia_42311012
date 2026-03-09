<template>
  <v-app>
    <div class="background">
      <div class="particles">
        <div v-for="n in 20" :key="n" class="particle" :style="getParticleStyle(n)"></div>
      </div>
    </div>

    <v-main>
      <v-container class="fill-height pa-0" fluid>
        <v-row no-gutters class="fill-height">
          <v-col cols="12" md="6" class="d-flex align-center justify-center">
            <v-card 
              class="glass-card pa-8" 
              width="450"
              elevation="0"
            >
              <div class="text-center mb-8">
                <v-avatar 
                  size="90" 
                  class="gradient-border mb-4"
                  :style="{ animation: 'float 3s ease-in-out infinite' }"
                >
                  <v-icon size="50" color="primary">mdi-shield-lock</v-icon>
                </v-avatar>
                
                <h1 class="text-h3 font-weight-black gradient-text">
                  Bienvenido
                </h1>
                <p class="text-subtitle-1 text-medium-emphasis mt-2">
                  Ingresa tus credenciales para continuar
                </p>
              </div>

              <v-form 
                ref="form" 
                v-model="valid" 
                @submit.prevent="handleLogin"
                class="mt-6"
              >
                <div class="input-wrapper" :class="{ 'focused': focusedField === 'email' }">
                  <v-text-field
                    v-model="email"
                    :rules="emailRules"
                    label="Correo electrónico"
                    placeholder="tu@ejemplo.com"
                    variant="outlined"
                    prepend-inner-icon="mdi-email-outline"
                    bg-color="transparent"
                    density="comfortable"
                    class="custom-input"
                    @focus="focusedField = 'email'"
                    @blur="focusedField = null"
                  >
                    <template v-slot:message="{ message }">
                      <span class="error-message">
                        <v-icon size="16" color="error">mdi-alert-circle</v-icon>
                        {{ message }}
                      </span>
                    </template>
                  </v-text-field>
                </div>

                <div class="input-wrapper mt-4" :class="{ 'focused': focusedField === 'password' }">
                  <v-text-field
                    v-model="password"
                    :rules="passwordRules"
                    label="Contraseña"
                    placeholder="••••••••"
                    variant="outlined"
                    prepend-inner-icon="mdi-lock-outline"
                    :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                    :type="showPassword ? 'text' : 'password'"
                    bg-color="transparent"
                    density="comfortable"
                    class="custom-input"
                    @focus="focusedField = 'password'"
                    @blur="focusedField = null"
                    @click:append-inner="showPassword = !showPassword"
                  ></v-text-field>
                </div>

                <div class="d-flex align-center justify-space-between mt-4">
                  <v-checkbox
                    v-model="remember"
                    label="Recordar acceso"
                    color="primary"
                    hide-details
                    density="comfortable"
                    class="custom-checkbox"
                  >
                    <template v-slot:label>
                      <span class="text-body-2">Recordar acceso</span>
                    </template>
                  </v-checkbox>
                  
                  <a href="#" class="forgot-link text-primary">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>

                <v-btn
                  block
                  size="x-large"
                  :color="valid ? 'primary' : ''"
                  :loading="loading"
                  :disabled="!valid"
                  @click="handleLogin"
                  class="login-btn text-none mt-6"
                  height="52"
                >
                  <span class="btn-content">
                    <span class="btn-text">Iniciar Sesión</span>
                    <v-icon class="btn-icon" size="24">mdi-arrow-right</v-icon>
                  </span>
                  <div class="shine-effect"></div>
                </v-btn>

                <div class="divider mt-6">
                  <span class="divider-text">o continúa con</span>
                </div>

                <div class="d-flex ga-3 mt-6">
                  <v-btn
                    block
                    variant="outlined"
                    height="48"
                    class="social-btn"
                    @click="socialLogin('google')"
                  >
                    <v-icon left size="22" color="#DB4437">mdi-google</v-icon>
                    <span class="ml-2">Google</span>
                  </v-btn>
                  
                  <v-btn
                    block
                    variant="outlined"
                    height="48"
                    class="social-btn"
                    @click="socialLogin('github')"
                  >
                    <v-icon left size="22">mdi-github</v-icon>
                    <span class="ml-2">GitHub</span>
                  </v-btn>
                </div>

                <div class="text-center mt-8 register-section">
                  <span class="text-medium-emphasis">¿No tienes una cuenta?</span>
                  <a href="#" class="register-link text-primary font-weight-bold ml-2">
                    Crear cuenta ahora
                    <v-icon size="18" class="register-icon">mdi-arrow-right</v-icon>
                  </a>
                </div>
              </v-form>
            </v-card>
          </v-col>

          <v-col cols="12" md="6" class="hero-panel d-none d-md-flex">
            <div class="hero-content">
              <div class="floating-cards">
                <v-card class="floating-card card-1" elevation="4">
                  <v-icon color="primary">mdi-account-check</v-icon>
                  <span>+10,000 usuarios</span>
                </v-card>
                
                <v-card class="floating-card card-2" elevation="4">
                  <v-icon color="warning">mdi-shield-check</v-icon>
                  <span>Seguridad 100%</span>
                </v-card>
                
                <v-card class="floating-card card-3" elevation="4">
                  <v-icon color="success">mdi-clock-fast</v-icon>
                  <span>Soporte 24/7</span>
                </v-card>
              </div>

              <h2 class="hero-title">Gestiona tus proyectos de manera inteligente</h2>
              
              <div class="features mt-8">
                <div v-for="(feature, i) in features" :key="i" class="feature-item">
                  <div class="d-flex align-center justify-space-between mb-2">
                    <span class="feature-label">{{ feature.label }}</span>
                    <span class="feature-value">{{ feature.value }}%</span>
                  </div>
                  <v-progress-linear
                    :model-value="feature.value"
                    :color="feature.color"
                    height="6"
                    rounded
                  ></v-progress-linear>
                </div>
              </div>

              <div class="testimonials mt-8">
                <div class="testimonial-scroll">
                  <div v-for="(testimonial, i) in testimonials" :key="i" class="testimonial-card">
                    <div class="d-flex align-center">
                      <v-avatar size="36" :color="testimonial.color" class="mr-3">
                        <span class="text-white">{{ testimonial.initials }}</span>
                      </v-avatar>
                      <div>
                        <div class="font-weight-bold">{{ testimonial.name }}</div>
                        <div class="text-caption text-medium-emphasis">{{ testimonial.role }}</div>
                      </div>
                    </div>
                    <div class="testimonial-text mt-2">
                      "{{ testimonial.text }}"
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      location="top"
      :timeout="3000"
      class="custom-snackbar"
    >
      <div class="d-flex align-center">
        <v-icon :color="snackbar.iconColor" class="mr-3">mdi-check-circle</v-icon>
        <span>{{ snackbar.text }}</span>
      </div>
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'

const valid = ref(false)
const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const focusedField = ref(null)

const features = [
  { label: 'Productividad', value: 95, color: 'primary' },
  { label: 'Seguridad', value: 99, color: 'success' },
  { label: 'Satisfacción', value: 97, color: 'warning' }
]

const testimonials = [
  { initials: 'JD', name: 'Juan Pérez', role: 'CEO TechCorp', text: 'Increíble plataforma, ha mejorado nuestra productividad enormemente', color: 'primary' },
  { initials: 'MG', name: 'María García', role: 'Project Manager', text: 'La mejor herramienta para gestión de equipos', color: 'secondary' },
  { initials: 'RL', name: 'Roberto López', role: 'Desarrollador', text: 'Interfaz intuitiva y muy fácil de usar', color: 'info' }
]

const snackbar = ref({
  show: false,
  text: '',
  color: 'success',
  iconColor: 'white'
})

const emailRules = [
  v => !!v || 'El correo es obligatorio',
  v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Ingresa un correo válido',
  v => v.length <= 50 || 'El correo es demasiado largo'
]

const passwordRules = [
  v => !!v || 'La contraseña es obligatoria',
  v => v.length >= 6 || 'Mínimo 6 caracteres',
  v => /[A-Z]/.test(v) || 'Debe contener una mayúscula',
  v => /[0-9]/.test(v) || 'Debe contener un número'
]

const getParticleStyle = (n) => {
  const size = Math.random() * 5 + 2
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animation: `floatParticle ${Math.random() * 10 + 10}s linear infinite`,
    animationDelay: `${Math.random() * 5}s`,
    opacity: Math.random() * 0.5
  }
}

const handleLogin = async () => {
  loading.value = true
  
  setTimeout(() => {
    loading.value = false
    snackbar.value = {
      show: true,
      text: '¡Login exitoso! Bienvenido de vuelta',
      color: 'success',
      iconColor: 'white'
    }
  }, 2000)
}

const socialLogin = (provider) => {
  snackbar.value = {
    show: true,
    text: `Conectando con ${provider}...`,
    color: 'info',
    iconColor: 'white'
  }
}
</script>

<style scoped>
.background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  z-index: 0;
}

.particles {
  position: relative;
  width: 100%;
  height: 100%;
}

.particle {
  position: absolute;
  background: rgba(102, 126, 234, 0.3);
  border-radius: 50%;
  pointer-events: none;
}

.glass-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  animation: slideUp 0.6s ease-out;
  z-index: 1;
}

.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.input-wrapper {
  position: relative;
  transition: transform 0.3s ease;
}

.input-wrapper.focused {
  transform: scale(1.02);
}

.custom-input :deep(.v-field) {
  background: rgba(255, 255, 255, 0.8) !important;
  border-radius: 12px !important;
  transition: all 0.3s ease;
}

.custom-input :deep(.v-field):hover {
  background: white !important;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.error-message {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  margin-top: 4px;
}

.login-btn {
  position: relative;
  overflow: hidden;
  border-radius: 12px !important;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: all 0.3s ease !important;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-icon {
  transition: transform 0.3s ease;
}

.login-btn:hover .btn-icon {
  transform: translateX(4px);
}

.shine-effect {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s ease;
}

.login-btn:hover .shine-effect {
  left: 100%;
}

.hero-panel {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-panel::before {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 50%);
  animation: rotate 20s linear infinite;
}

.hero-content {
  position: relative;
  z-index: 2;
  color: white;
  max-width: 500px;
  padding: 40px;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 30px;
  text-shadow: 2px 4px 10px rgba(0,0,0,0.2);
}

.floating-cards {
  position: relative;
  height: 150px;
  margin-bottom: 40px;
}

.floating-card {
  position: absolute;
  padding: 12px 20px;
  border-radius: 40px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.95) !important;
  color: #333;
  animation: float 3s ease-in-out infinite;
  white-space: nowrap;
}

.card-1 {
  top: 0;
  left: 0;
  animation-delay: 0s;
}

.card-2 {
  top: 20px;
  right: 0;
  animation-delay: 0.5s;
}

.card-3 {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 1s;
}

.feature-item {
  margin-bottom: 20px;
}

.feature-label {
  font-size: 0.9rem;
  opacity: 0.9;
}

.feature-value {
  font-weight: bold;
}

.testimonials {
  max-height: 200px;
  overflow: hidden;
}

.testimonial-scroll {
  animation: scroll 20s linear infinite;
}

.testimonial-card {
  background: rgba(255,255,255,0.1);
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 10px;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255,255,255,0.2);
}

.testimonial-text {
  font-size: 0.9rem;
  font-style: italic;
  opacity: 0.9;
}

.divider {
  position: relative;
  text-align: center;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 45%;
  height: 1px;
  background: rgba(0,0,0,0.1);
}

.divider::before { left: 0; }
.divider::after { right: 0; }

.divider-text {
  background: rgba(255,255,255,0.9);
  padding: 0 20px;
  color: #666;
  font-size: 0.9rem;
}

.social-btn {
  border-radius: 12px !important;
  border: 2px solid rgba(102, 126, 234, 0.2) !important;
  background: white !important;
  transition: all 0.3s ease !important;
}

.social-btn:hover {
  transform: translateY(-2px);
  border-color: #667eea !important;
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
}

.register-section {
  position: relative;
}

.register-link {
  text-decoration: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.3s ease;
}

.register-link:hover {
  gap: 8px;
}

.register-icon {
  transition: transform 0.3s ease;
}

.register-link:hover .register-icon {
  transform: translateX(4px);
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes floatParticle {
  from { transform: translateY(0) translateX(0); }
  to { transform: translateY(-100vh) translateX(100vw); }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes scroll {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}

@media (max-width: 960px) {
  .glass-card {
    width: 90%;
    margin: 20px;
  }
}
</style>