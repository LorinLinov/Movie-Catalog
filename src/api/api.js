import axios from 'axios';

const SUPABASE_URL = process.env.EXPO_PUBLIC_API_URL;
const SUPABASE_KEY = process.env.EXPO_PUBLIC_API_KEY;
const SUPABASE_JWT = process.env.EXPO_PUBLIC_API_JWT;

const commonHeaders = {
  "apikey": SUPABASE_KEY,
  'Content-Type': 'application/json',
};

const createClient = (path) =>
  axios.create({
    baseURL: `${SUPABASE_URL}${path}`,
    headers: commonHeaders,
  });

export const api = createClient('/rest/v1');
export const auth = createClient('/auth/v1');
export const storage = createClient('/storage/v1/object');