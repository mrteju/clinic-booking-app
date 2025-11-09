import axios from 'axios';
import * as Application from 'expo-application';

export const API = axios.create({
  timeout: 10000,
  baseURL: process.env.EXPO_PUBLIC_BASE_URL + '/api/',
});

API.interceptors.request.use((config) => {
  if (!config.headers['Authorization']) {
    const id = Application.getAndroidId();
    config.headers['Authorization'] = id;
    API.defaults.headers['Authorization'] = id;
  }
  return config;
});
