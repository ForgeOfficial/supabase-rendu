import { defineStore } from 'pinia'
import { supabase } from '@/supabase'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        loading: false,
        error: null,
        accessToken: localStorage.getItem('access_token') || null,
    }),

    actions: {
        async loadUser() {
            this.loading = true
            const { data, error } = await supabase.auth.getSession()

            if (data?.session) {
                this.user = data.session.user
                this.accessToken = data.session.access_token
                localStorage.setItem('access_token', data.session.access_token)
            } else {
                this.user = null
                this.accessToken = null
                localStorage.removeItem('access_token')
            }

            this.error = error
            this.loading = false
        },

        async signIn(email, password) {
            this.loading = true
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })
            this.loading = false
            this.error = error

            if (error) throw error

            this.user = data?.user ?? null
            if (data?.session?.access_token) {
                this.accessToken = data.session.access_token
                localStorage.setItem('access_token', data.session.access_token)
            }

            return data
        },

        async signOut() {
            await supabase.auth.signOut()
            this.user = null
            this.accessToken = null
            localStorage.removeItem('access_token');
            router
        },

        listenToAuthChanges() {
            supabase.auth.onAuthStateChange(async (event, session) => {
                if (event === 'SIGNED_IN') {
                    this.user = session?.user ?? null
                    this.accessToken = session?.access_token ?? null
                    localStorage.setItem('access_token', session?.access_token ?? '')
                } else if (event === 'SIGNED_OUT') {
                    this.user = null
                    this.accessToken = null
                    localStorage.removeItem('access_token')
                }
            })
        },
    },
})
