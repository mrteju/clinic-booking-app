import React from 'react';
import { API } from '@/utils';
import { ROUTE } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';

const BookingListPage = () => {
  const { data, isLoading, isRefetching, refetch } = useQuery({
    queryKey: [ROUTE.BOOKINGS_MY],
    queryFn: async () => {
      const { data } = await API.get(ROUTE.BOOKINGS_MY);
      return data?.data?.result || [];
    },
  });

  const bookings = data || [];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-4 py-3">
        <Text className="mb-2 text-2xl font-semibold text-gray-800">My Bookings</Text>
        <Text className="text-gray-500">View your recent wellness appointments</Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : bookings.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Ionicons name="calendar-outline" size={48} color="#9ca3af" />
          <Text className="mt-2 text-gray-500">No bookings found</Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item._id}
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          renderItem={({ item }) => {
            const clinic = item.clinicId;
            return (
              <View className="mb-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                {/* Clinic Name */}
                <Text className="text-lg font-semibold text-gray-900">
                  {clinic?.name || 'Unknown Clinic'}
                </Text>
                <Text className="text-sm text-gray-500">{clinic?.address || '-'}</Text>

                <View className="my-3 h-[1px] bg-gray-100" />

                {/* Customer Info */}
                <View className="mb-1 flex-row justify-between">
                  <Text className="text-gray-600">Customer:</Text>
                  <Text className="font-medium text-gray-800">{item.customerName}</Text>
                </View>
                <View className="mb-1 flex-row justify-between">
                  <Text className="text-gray-600">Phone:</Text>
                  <Text className="font-medium text-gray-800">{item.customerPhone}</Text>
                </View>

                {/* Payment & Price */}
                <View className="mb-1 flex-row justify-between">
                  <Text className="text-gray-600">Payment Mode:</Text>
                  <Text className="font-medium capitalize text-gray-800">{item.paymentMode}</Text>
                </View>
                <View className="mb-1 flex-row justify-between">
                  <Text className="text-gray-600">Price:</Text>
                  <Text className="font-semibold text-blue-600">₹{item.price}</Text>
                </View>

                {/* Status */}
                <View className="mt-2 flex-row justify-between">
                  <Text className="text-gray-600">Status:</Text>
                  <View
                    className={`rounded-full px-3 py-1 ${
                      item.status === 'queue'
                        ? 'bg-yellow-100'
                        : item.status === 'completed'
                          ? 'bg-green-100'
                          : 'bg-gray-100'
                    }`}>
                    <Text
                      className={`text-xs font-semibold ${
                        item.status === 'queue'
                          ? 'text-yellow-800'
                          : item.status === 'completed'
                            ? 'text-green-800'
                            : 'text-gray-700'
                      }`}>
                      {item.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Date */}
                <View className="mt-3 flex-row justify-between border-t border-gray-100 pt-2">
                  <Text className="text-xs text-gray-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                  <Text className="text-xs text-gray-500">
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default BookingListPage;
