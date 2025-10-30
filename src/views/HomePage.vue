<script setup>
import {useAuthStore} from "@/stores/auth.js";
import {supabase} from "@/supabase/index.js";
import {ref} from "vue";
import { useRouter } from 'vue-router'

const auth = useAuthStore();
const cards = ref([])
const router = useRouter()

const fetchCards = async () => {
  const { data, error } = await supabase
      .from('cards')
      .select(`
        id,
        name,
        hp,
        attack,
        mana_cost,
        image,
        clans (name)
      `)
  if (error) console.error(error)
  else cards.value = data
}

const deleteCard = async (id) => {
  await supabase.from('cards').delete().eq('id', id);
  await fetchCards();
}


fetchCards();
</script>

<template>
  <main class="flex-grow p-8">
    <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center">

      <div v-for="card in cards" class="bg-white rounded-2xl shadow-md overflow-hidden w-64">
        <img :src="card.image"
             :alt="card.name" class="w-full h-56 object-cover">
        <div class="p-4 text-center relative">
          <div class="absolute top-3 right-3 bg-yellow-400 text-gray-900 font-bold rounded-full w-7 h-7 flex items-center justify-center text-sm">{{card.mana_cost}}</div>
          <h2 class="text-xl font-extrabold uppercase tracking-wide">{{card.name}}</h2>
          <p class="text-sm text-gray-500 mb-3">{{card.clans.name}}</p>

          <div class="flex justify-center space-x-4 mb-3">
            <div class="flex items-center space-x-1 text-red-600 font-bold">
              <i class="bi bi-heart-fill"></i><span>{{card.hp}}</span>
            </div>
            <div class="flex items-center space-x-1 text-indigo-600 font-bold">
              <i class="bi bi-flower1"></i><span>{{card.attack}}</span>
            </div>
          </div>

          <div v-if="auth.user" class="flex justify-center space-x-2">
            <button @click="router.push({name: 'Update', params: {id: card.id}})" class="bg-blue-600 text-white text-sm px-3 py-1 rounded-md flex items-center space-x-1 hover:bg-blue-700">
              <i class="bi bi-pencil-square"></i><span>Éditer</span>
            </button>
            <button @click="deleteCard(card.id)" class="bg-red-600 text-white text-sm px-3 py-1 rounded-md flex items-center space-x-1 hover:bg-red-700">
              <i class="bi bi-trash-fill"></i><span>Supprimer</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  </main>
</template>

<style scoped>

</style>