<script setup>
import { RouterView } from 'vue-router'
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from 'vue-router';
const auth = useAuthStore();
const router = useRouter();

const logout = () => {
  auth.signOut();
  router.push({name: 'Home'})
}
</script>

<template>
  <header class="bg-slate-800 text-white flex justify-between items-center px-8 py-3">
    <div class="flex items-center space-x-8">
      <h1 class="font-bold text-lg">TCG</h1>
      <nav class="flex space-x-6">
        <RouterLink to="/" class="hover:underline">Cartes</RouterLink>
        <RouterLink v-if="auth.user" to="/create" class="hover:underline">Ajouter une carte</RouterLink>
      </nav>
    </div>
    <button v-if="auth.user" class="text-sm hover:underline" @click="logout()">Déconnexion</button>
    <RouterLink v-if="!auth.user" to="/login" class="hover:underline">Login</RouterLink>

  </header>

  <RouterView />
</template>