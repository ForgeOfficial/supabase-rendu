import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://zvygucqbzwmrihjfplce.supabase.co"
const supabaseAnonKey = "sb_publishable_8903ejHvQn4WJfe45sQwHA_tliBk7HI"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)