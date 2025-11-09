import { API } from '@/utils';
import React, { FC } from 'react';
import { useStore } from '@/store';
import { ROUTE } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import RNPickerSelect from 'react-native-picker-select';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, Modal, TouchableOpacity, TextInput } from 'react-native';

type BookingFormData = {
  date: string;
  slot: string;
  paymentMode: string;
  customerName: string;
  customerPhone: string;
};

type BookingForm = { date: string; onClose: () => void };

const timeSlots = (startTime: string, endTime: string, filter: string[]) => {
  const slots = [];
  const start = parseInt(startTime.split(':')[0]);
  const end = parseInt(endTime.split(':')[0]);
  for (let hour = start; hour < end; hour++) {
    const startLabel = `${hour.toString().padStart(2, '0')}:00`;
    const endLabel = `${(hour + 1).toString().padStart(2, '0')}:00`;
    if (filter.includes(startLabel)) continue;
    slots.push({ label: `${startLabel} - ${endLabel}`, value: `${startLabel} - ${endLabel}` });
  }
  return slots;
};

export const BookingForm: FC<BookingForm> = ({ date, onClose }) => {
  const clinlic = useStore((s) => s.clinlic);
  const { id } = useLocalSearchParams();
  const { data } = useQuery({
    enabled: !!date,
    queryKey: [ROUTE.SLOT, id, date],
    queryFn: async () => {
      const { data } = await API.get(`${ROUTE.SLOT}/${id}?date=${date}`);
      return data?.data?.result?.bookedSlots;
    },
  });
  console.log('🚀 ~ BookingForm ~ data:------------------------------', data);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    defaultValues: { slot: '', paymentMode: '', customerName: '', customerPhone: '' },
  });

  const onSubmit = (data: BookingFormData) => {
    API.post(ROUTE.BOOKINGS, {
      date,
      clinicId: clinlic?.id,
      price: clinlic?.chargesStart,
      paymentMode: data.paymentMode,
      endAt: data.slot.split(' - ')[1],
      startAt: data.slot.split(' - ')[0],
      customerName: data.customerName,
      customerPhone: data.customerPhone,
    })
      .then(({ data }) => {
        Toast.show({ type: 'success', text1: data?.data?.message });
        console.log('🚀 ~ onSubmit ~ res:', data?.data);
        onClose();
      })
      .catch((e) => Toast.show({ type: 'error', text1: 'Error while boocking slote' }));
  };

  return (
    <Modal visible={!!date} onRequestClose={() => onClose()}>
      <SafeAreaView className="flex-1 bg-gray-50 p-5">
        <Text className="mb-5 text-2xl font-bold text-gray-900">Book Appointment</Text>

        {/* Customer Name */}
        <View className="mb-4">
          <Text className="mb-1 font-medium text-gray-700">Customer Name</Text>
          <Controller
            control={control}
            name="customerName"
            rules={{ required: 'Customer name is required' }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="rounded-lg border border-gray-200 bg-white px-3 py-2"
                placeholder="Enter customer name"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.customerName && (
            <Text className="mt-1 text-xs text-red-500">{errors.customerName.message}</Text>
          )}
        </View>

        {/* Customer Phone */}
        <View className="mb-4">
          <Text className="mb-1 font-medium text-gray-700">Customer Phone</Text>
          <Controller
            control={control}
            name="customerPhone"
            rules={{
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Enter a valid 10-digit phone number',
              },
            }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="rounded-lg border border-gray-200 bg-white px-3 py-2"
                placeholder="Enter phone number"
                keyboardType="phone-pad"
                maxLength={10}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.customerPhone && (
            <Text className="mt-1 text-xs text-red-500">{errors.customerPhone.message}</Text>
          )}
        </View>

        {/* Time Slot Dropdown */}
        <View className="mb-4">
          <Text className="mb-1 font-medium text-gray-700">Select Time Slot</Text>
          <Controller
            control={control}
            name="slot"
            rules={{ required: 'Please select a time slot' }}
            render={({ field: { onChange, value } }) => (
              <View className="rounded-lg border border-gray-200 bg-white">
                <RNPickerSelect
                  value={value}
                  onValueChange={onChange}
                  items={timeSlots(
                    clinlic?.startTime,
                    clinlic?.endTime,
                    data?.map((e: any) => e.startAt)
                  )}
                  placeholder={{ label: 'Choose slot...', value: '' }}
                  style={{
                    inputIOS: { padding: 12, fontSize: 15 },
                    inputAndroid: { padding: 12, fontSize: 15 },
                  }}
                  useNativeAndroidPickerStyle={false}
                  Icon={() => (
                    <Ionicons
                      size={20}
                      color="#6b7280"
                      name="chevron-down"
                      style={{ position: 'absolute', right: 12, top: 14 }}
                    />
                  )}
                />
              </View>
            )}
          />
          {errors?.slot && <Text className="mt-1 text-xs text-red-500">{errors.slot.message}</Text>}
        </View>

        {/* Payment Mode */}
        <View className="mb-6">
          <Text className="mb-1 font-medium text-gray-700">Payment Mode</Text>
          <Controller
            control={control}
            name="paymentMode"
            rules={{ required: 'Select a payment mode' }}
            render={({ field: { onChange, value } }) => (
              <View className="flex-row gap-3">
                {['cash', 'card', 'upi'].map((mode) => (
                  <TouchableOpacity
                    key={mode}
                    onPress={() => onChange(mode)}
                    className={`flex-row items-center rounded-lg border px-4 py-2 ${
                      value === mode ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
                    }`}>
                    <Ionicons
                      name={
                        mode === 'cash'
                          ? 'cash-outline'
                          : mode === 'card'
                            ? 'card-outline'
                            : 'qr-code-outline'
                      }
                      size={18}
                      color={value === mode ? '#2563eb' : '#6b7280'}
                    />
                    <Text
                      className={`ml-2 text-sm ${
                        value === mode ? 'font-semibold text-blue-600' : 'text-gray-700'
                      }`}>
                      {mode.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          />
          {errors.paymentMode && (
            <Text className="mt-1 text-xs text-red-500">{errors.paymentMode.message}</Text>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity onPress={handleSubmit(onSubmit)} className="rounded-xl bg-blue-600 py-3">
          <Text className="text-center text-base font-semibold text-white">Confirm Booking</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </Modal>
  );
};
