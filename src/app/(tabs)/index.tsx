import { API } from '@/utils';
import { ROUTE } from '@/constants';
import { ClinicCard } from '@/components';
import { useTranslation } from 'react-i18next';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, View, FlatList, RefreshControl, ActivityIndicator } from 'react-native';

export default function Home() {
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();

  const { data, fetchNextPage, isRefetching, refetch, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      initialPageParam: 1,
      queryKey: [ROUTE.CLINICS],
      queryFn: async ({ pageParam }) => {
        const { data } = await API.get(ROUTE.CLINICS, { params: { page: pageParam, limit: 5 } });
        return data.data?.result;
      },
      getNextPageParam: ({ pagination }) =>
        pagination?.total > pagination?.page ? pagination?.page + 1 : undefined,
    });

  const clinics = data?.pages.flatMap((p) => p?.results) ?? [];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-4 py-3">
        <Text className="mb-2 text-2xl font-semibold text-gray-800">Clinics Near You</Text>
        <Text className="mb-4 text-gray-500">Explore trusted wellness and therapy centers</Text>
      </View>

      <FlatList
        data={clinics}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ClinicCard item={item} />}
        onEndReached={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
        ListFooterComponent={() =>
          isFetchingNextPage && (
            <View className="h-8 w-full items-center justify-center">
              <ActivityIndicator />
            </View>
          )
        }
      />
    </SafeAreaView>
  );
}
