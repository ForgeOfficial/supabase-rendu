<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    await auth.signIn(email.value, password.value);
    await router.push({name: 'Home'})
  } catch (err) {
    console.error('Erreur login:', err.message)
  }
}
</script>

<template>
  <div class="login flex flex-col items-center mt-20">
    <form @submit.prevent="login" class="flex flex-col w-64 space-y-3">
      <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="border border-gray-400 rounded px-2 py-1"
      />
      <input
          v-model="password"
          type="password"
          placeholder="Mot de passe"
          class="border border-gray-400 rounded px-2 py-1"
      />
      <button
          :disabled="auth.loading"
          class="bg-blue-500 text-white rounded py-1 hover:bg-blue-600 disabled:bg-gray-400"
      >
        Connexion
      </button>
    </form>

    <p v-if="auth.error" class="text-red-600 text-sm mt-2">
      {{ auth.error.message }}
    </p>
  </div>

</template>