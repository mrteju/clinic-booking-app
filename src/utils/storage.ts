import Storage from 'expo-sqlite/kv-store';

export const storage = {
  removeItem: (key: StoreKeys) => Storage.removeItemSync(key),
  getItem: (key: StoreKeys) => JSON.parse(Storage.getItemSync(key) || 'null'),
  setItem: (key: StoreKeys, value: unknown) => Storage.setItemSync(key, JSON.stringify(value)),
};
