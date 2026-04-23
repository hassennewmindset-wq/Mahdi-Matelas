
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://vbrkqndsbmgcrmwrkbdp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_2lcN4b2BdFLbcvjOe-wWzQ_2kvN8oen';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
