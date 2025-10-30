<script setup>
import {ref} from 'vue'
import {supabase} from "@/supabase/index.js";
import {useRouter, useRoute} from 'vue-router'

const route = useRoute()
const router = useRouter()

const cardId = route.params['id'];

const form = ref({
  name: '',
  hp: 0,
  attack: 0,
  mana: 0,
  clan: '',
  image: null,
})

const clans = ref([]);
const preview = ref(null)


const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    form.value.image = file
    preview.value = URL.createObjectURL(file)
  }
}

const deleteCard = async () => {
  await supabase.from('cards').delete().eq('id', cardId);
  await router.push({name: 'Home'})
}

const submitForm = async () => {
  if (form.value.name.length < 2 || !form.value.image) return alert('error please fill all');
  const request = {
    name: form.value.name,
    hp: form.value.hp,
    attack: form.value.attack,
    mana_cost: form.value.mana,
    clan_id: form.value.clan
  };
  if (form.value.image instanceof File) {
    const image_name = `${Date.now()}_${form.value.image.name}`;
    await supabase.storage.from('cards').upload(image_name, form.value.image, {
      cacheControl: '3600',
      upsert: false
    });
    request.image = `https://zvygucqbzwmrihjfplce.supabase.co/storage/v1/object/public/cards/${image_name}`
  }
  await supabase.from('cards').update([request])
      .eq('id', cardId)
  await router.push({name: 'Home'})
}

const fetchClans = async () => {
  const {data, error} = await supabase
      .from('clans')
      .select(`*`)
  if (error) console.error(error)
  else clans.value = data
}

const fetchCard = async () => {
  const {data, error} = await supabase
      .from('cards')
      .select(`
        id,
        name,
        hp,
        attack,
        mana_cost,
        image,
        clans (id, name)
      `)
      .eq('id', cardId)
      .single();
  if (error) console.error(error)
  else {
    preview.value = URL.parse(data.image)
    form.value = {
      name: data.name,
      hp: data.hp,
      attack: data.attack,
      mana: data.mana_cost,
      clan: data.clans.id,
      image: data.image,
    }
  }
}
if (cardId) {
  fetchClans();
  fetchCard()
} else router.push({name: 'Home'})
</script>

<template>
  <div class="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow">
    <h1 class="text-2xl font-bold mb-6">Ajouter une nouvelle carte</h1>

    <form @submit.prevent="submitForm" class="space-y-6">
      <div>
        <label class="block text-gray-700 font-medium mb-1">Nom de la carte</label>
        <input v-model="form.name" type="text"
               class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label class="block text-gray-700 font-medium mb-1">Points de vie</label>
          <input v-model.number="form.hp" type="number" min="0"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
        </div>
        <div>
          <label class="block text-gray-700 font-medium mb-1">Attaque</label>
          <input v-model.number="form.attack" type="number" min="0"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
        </div>
        <div>
          <label class="block text-gray-700 font-medium mb-1">Coût en mana</label>
          <input v-model.number="form.mana" type="number" min="0"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
        </div>
      </div>

      <div>
        <label class="block text-gray-700 font-medium mb-1">Clan</label>
        <select v-model="form.clan"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option v-for="clan in clans" :key="clan.id" :value="clan.id">{{ clan.name }}</option>
        </select>
      </div>

      <div>
        <label class="block text-gray-700 font-medium mb-2">Image de la carte</label>
        <div class="flex items-center space-x-4">
          <div class="w-16 h-16 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
            <img v-if="preview" :src="preview" alt="Prévisualisation" class="object-cover w-full h-full"/>
            <i v-else class="bi bi-person text-3xl text-gray-400"></i>
          </div>
          <div>
            <input type="file" id="file" accept="image/*" class="hidden" @change="onFileChange"/>
            <label for="file"
                   class="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-md cursor-pointer inline-block text-sm font-medium">
              Changer
            </label>
          </div>
        </div>
      </div>

      <div class="flex justify-end space-x-4 pt-4">
        <button type="button"
                @click="deleteCard"
                class="bg-gray-100 text-red-700 px-4 py-2 rounded-md hover:bg-red-200">
          Delete
        </button>
        <button type="submit"
                class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
          Enregistrer
        </button>
      </div>
    </form>
  </div>
</template>