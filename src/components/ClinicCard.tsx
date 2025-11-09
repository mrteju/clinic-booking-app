import React, { FC } from 'react';
import { Link } from 'expo-router';
import { useStore } from '@/store';
import { View, Text, TouchableOpacity } from 'react-native';

type ClinicCard = { item: Record<string, any> };

export const ClinicCard: FC<ClinicCard> = ({ item }) => {
  const setClinlic = useStore((s) => s.setClinlic);
  return (
    <View className="mx-4 mb-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <Text className="mb-1 text-lg font-semibold text-gray-900">{item.name}</Text>
      <Text className="mb-1 text-gray-600">{item.address}</Text>
      <Text className="mb-2 text-sm text-gray-500">{item.desc}</Text>

      <View className="mb-3 flex-row items-center justify-between">
        <Text className="font-medium text-gray-700">
          ₹{item.chargesStart} - ₹{item.chargesEnd}
        </Text>
        <Text className="text-sm text-gray-500">{item.totalDoctor} Doctors</Text>
      </View>

      <Link asChild href={`/book-slote/${item?.id}`} onPress={() => setClinlic(item)}>
        <TouchableOpacity className="rounded-lg bg-blue-500 py-2">
          <Text className="text-center font-semibold text-white">Book Slote</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};
