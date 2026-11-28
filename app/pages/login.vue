<template>
  <div class="min-h-screen w-full bg-[#07070b] bg-login-ambient text-[#f5f7fa] flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative selection:bg-[#10b981]/20 selection:text-[#10b981] overflow-x-hidden font-sans">
    <!-- Centered Login Container (max-width ~420px) -->
    <div class="w-full max-w-[420px] mx-auto my-auto flex flex-col items-center">
      <!-- Official KavoraX Global Logo -->
      <div class="flex flex-col items-center mb-4">
        <img
          src="/images/kavorax-logo.png?v=2"
          alt="KavoraX Global Private Limited"
          class="h-24 w-auto object-contain filter drop-shadow-[0_0_25px_rgba(16,185,129,0.35)]"
        />
      </div>

      <!-- Small Pill Label in Neutral Style -->
      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[11px] font-mono mb-3">
        <span class="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
        <span>Enterprise Administration</span>
      </div>

      <!-- Heading & Subtitle -->
      <h1 class="text-2xl sm:text-[28px] font-semibold text-white tracking-tight text-center font-sans">
        Sign in to your account
      </h1>
      <p class="text-xs sm:text-sm text-white/50 mt-1.5 text-center leading-relaxed max-w-[340px]">
        Enter your administrative credentials to access the console.
      </p>

      <!-- Centered Login Card (#0c141e surface, border-white/[0.08], rounded-2xl) -->
      <div class="w-full rounded-2xl border border-white/[0.08] bg-[#0c141e] p-6 sm:p-7 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] space-y-4 mt-6">
        <!-- Status Feedback Banner -->
        <div
          v-if="statusMessage"
          :class="[
            'p-3.5 rounded-xl text-xs border flex items-start justify-between gap-2.5 transition-all',
            statusType === 'error'
              ? 'bg-rose-950/40 border-rose-800/60 text-rose-300'
              : statusType === 'info'
              ? 'bg-[#07070b] border-white/10 text-white/60'
              : 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
          ]"
        >
          <div class="flex items-start gap-2.5">
            <Info class="w-4 h-4 flex-shrink-0 mt-0.5 text-[#10b981]" />
            <div class="leading-relaxed">
              <span class="font-medium text-[#f5f7fa] block mb-0.5">{{ statusTitle }}</span>
              {{ statusMessage }}
              <div v-if="showDashboardLink" class="mt-2">
                <NuxtLink
                  to="/admin"
                  class="inline-flex items-center gap-1.5 font-medium text-[#10b981] hover:text-[#34d399] transition-colors underline"
                >
                  <span>Preview Admin Console</span>
                  <span>&rarr;</span>
                </NuxtLink>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="text-[#64748b] hover:text-white p-0.5 flex-shrink-0"
            @click="clearStatus"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Login Form -->
        <form class="space-y-4" @submit.prevent="handleSubmit">
          <!-- Email Address Field -->
          <div>
            <label for="admin-email" class="text-xs font-medium text-white/60 block mb-1.5">
              Email address
            </label>
            <div
              :class="[
                'relative rounded-xl border bg-[#07070b] px-3.5 py-2.5 sm:py-3 flex items-center transition-colors',
                emailError
                  ? 'border-rose-500/80 ring-1 ring-rose-500/30'
                  : 'border-white/10 focus-within:border-[#10b981] focus-within:ring-1 focus-within:ring-[#10b981]/20'
              ]"
            >
              <Mail class="w-4 h-4 text-white/40 mr-3 flex-shrink-0" aria-hidden="true" />
              <input
                id="admin-email"
                v-model="email"
                type="email"
                autocomplete="email"
                placeholder="name@company.com"
                class="w-full bg-transparent text-white text-sm placeholder:text-white/30 focus:outline-none"
                :disabled="isLoading"
                @input="emailError = ''"
              />
            </div>
            <p v-if="emailError" class="text-xs text-rose-400 mt-1 pl-1">
              {{ emailError }}
            </p>
          </div>

          <!-- Password Field -->
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label for="admin-password" class="text-xs font-medium text-white/60">
                Password
              </label>
              <button
                type="button"
                class="text-xs text-[#10b981] hover:text-[#34d399] transition-colors font-medium focus:outline-none"
                @click="handleForgotPassword"
              >
                Forgot password?
              </button>
            </div>
            <div
              :class="[
                'relative rounded-xl border bg-[#07070b] px-3.5 py-2.5 sm:py-3 flex items-center transition-colors',
                passwordError
                  ? 'border-rose-500/80 ring-1 ring-rose-500/30'
                  : 'border-white/10 focus-within:border-[#10b981] focus-within:ring-1 focus-within:ring-[#10b981]/20'
              ]"
            >
              <Lock class="w-4 h-4 text-white/40 mr-3 flex-shrink-0" aria-hidden="true" />
              <input
                id="admin-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="Enter your password"
                class="w-full bg-transparent text-white text-sm placeholder:text-white/30 focus:outline-none"
                :disabled="isLoading"
                @input="passwordError = ''"
              />
              <button
                type="button"
                class="text-white/40 hover:text-white transition-colors ml-2 p-0.5 focus:outline-none"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                <EyeOff v-if="showPassword" class="w-4 h-4" />
                <Eye v-else class="w-4 h-4" />
              </button>
            </div>
            <p v-if="passwordError" class="text-xs text-rose-400 mt-1 pl-1">
              {{ passwordError }}
            </p>
          </div>

          <!-- Remember Me Checkbox -->
          <div class="flex items-center justify-between pt-1">
            <label class="flex items-center gap-2 cursor-pointer select-none">
              <input
                v-model="rememberMe"
                type="checkbox"
                class="w-4 h-4 rounded border-white/10 bg-[#07070b] text-[#10b981] focus:ring-[#10b981]/20 focus:ring-offset-0 transition-colors cursor-pointer"
              />
              <span class="text-xs text-white/60">Remember this device</span>
            </label>
          </div>

          <!-- Sign In Submit Button -->
          <button
            type="submit"
            :disabled="isLoading"
            class="w-full rounded-xl bg-[#10b981] hover:bg-[#059669] active:bg-[#047857] text-[#07070b] font-semibold text-sm py-3 px-4 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.4)] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group mt-2"
          >
            <Loader2 v-if="isLoading" class="w-4 h-4 animate-spin text-[#07070b]" />
            <span v-else>Sign In</span>
            <ArrowRight v-if="!isLoading" class="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      </div>

      <!-- Footer Info -->
      <p class="text-[11px] text-white/40 mt-8 text-center leading-relaxed">
        KavoraX Global Private Limited &bull; Enterprise Administration Console
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Info,
  X
} from 'lucide-vue-next'
import { useAuth } from '~/composables/useAuth'

definePageMeta({
  layout: false
})

useHead({
  title: 'Sign In — KavoraX Global Admin Portal',
  meta: [
    {
      name: 'description',
      content: 'Access the KavoraX Global administration portal.'
    }
  ]
})

const route = useRoute()
const { login, isAuthenticated } = useAuth()

const email = ref('admin@kavorax.com')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(true)
const isLoading = ref(false)

const emailError = ref('')
const passwordError = ref('')
const statusTitle = ref('')
const statusMessage = ref('')
const statusType = ref<'info' | 'error' | 'success'>('info')
const showDashboardLink = ref(false)

onMounted(() => {
  if (route.query.sessionExpired) {
    statusType.value = 'error'
    statusTitle.value = 'Session Expired'
    statusMessage.value = 'Your administrator session has expired. Please sign in again.'
  }
})

const validateForm = () => {
  let isValid = true
  emailError.value = ''
  passwordError.value = ''

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email.value.trim()) {
    emailError.value = 'Email address is required.'
    isValid = false
  } else if (!emailPattern.test(email.value.trim())) {
    emailError.value = 'Please provide a valid corporate email address.'
    isValid = false
  }

  if (!password.value) {
    passwordError.value = 'Password is required.'
    isValid = false
  } else if (password.value.length < 6) {
    passwordError.value = 'Password must be at least 6 characters in length.'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (isLoading.value) return
  if (!validateForm()) return

  isLoading.value = true
  statusMessage.value = ''
  statusTitle.value = ''
  showDashboardLink.value = false

  try {
    await login({
      email: email.value.trim(),
      password: password.value
    })

    statusType.value = 'success'
    statusTitle.value = 'Sign In Successful'
    statusMessage.value = 'Credentials verified. Redirecting to Admin Console...'

    const targetUrl = (route.query.redirect as string) || '/admin'
    await navigateTo(targetUrl)
  } catch (err: any) {
    statusType.value = 'error'
    statusTitle.value = 'Authentication Failed'
    statusMessage.value = err.message || 'Invalid credentials or server error. Please try again.'
  } finally {
    isLoading.value = false
  }
}

const handleForgotPassword = () => {
  statusType.value = 'info'
  statusTitle.value = 'Password Recovery Managed by Administrator'
  statusMessage.value =
    'Self-service password recovery is managed via Enterprise SSO / IT Administrator. Please contact your organization’s IT service desk or systems administrator.'
  showDashboardLink.value = false
}

const clearStatus = () => {
  statusTitle.value = ''
  statusMessage.value = ''
  showDashboardLink.value = false
}
</script>
