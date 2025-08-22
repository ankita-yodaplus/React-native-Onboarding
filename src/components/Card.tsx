import React from 'react';
import { TouchableOpacity, ViewStyle } from 'react-native';
import { Box } from 'native-base';
import { COLORS } from '../constants/colors';

type Props = {
  onPress?: () => void;
  style?: ViewStyle;
  children: React.ReactNode;
};

export default function Card({ onPress, style, children }: Props) {
  const content = (
    <Box
      bg={COLORS.card}
      borderColor={COLORS.border}
      borderWidth={1}
      rounded="2xl"
      p="4"
      shadow="6"
      style={style}
    >
      {children}
    </Box>
  );

  return onPress ? (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress}>{content}</TouchableOpacity>
  ) : content;
}
