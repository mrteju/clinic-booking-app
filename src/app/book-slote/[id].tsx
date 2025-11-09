import moment from 'moment';
import React, { useState } from 'react';
import { BookingForm } from '@/components';
import { Calendar } from 'react-native-calendars';
import { FlatList, Text, View } from 'react-native';

const Page = () => {
  const [slote, setSlote] = useState<''>('');

  return (
    <View className="flex-1 bg-white p-4">
      <Calendar
        enableSwipeMonths={true}
        monthFormat={'MMMM - yyyy'}
        minDate={moment().format('YYYY-MM-DD')}
        // @ts-ignore
        onDayPress={({ dateString }) => setSlote(dateString)}
      />
      <Text className="mt-2">Note: Select Date for Book Slote</Text>
      <FlatList data={[]} renderItem={() => null} />
      <BookingForm date={slote} onClose={() => setSlote('')} />
    </View>
  );
};

export default Page;
