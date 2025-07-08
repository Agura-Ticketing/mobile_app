import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Colors from '@/constants/colors';
import { EventCategory } from '@/mocks/events';

interface CategoryButtonProps {
  category: EventCategory;
  selected: boolean;
  onPress: () => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({
  category,
  selected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected && styles.selectedContainer,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    minWidth: 80,
  },
  selectedContainer: {
    backgroundColor: Colors.primary,
  },
  text: {
    color: Colors.text,
    fontWeight: '500',
    fontSize: 14,
  },
  selectedText: {
    color: Colors.text,
    fontWeight: '600',
  },
});

export default CategoryButton;