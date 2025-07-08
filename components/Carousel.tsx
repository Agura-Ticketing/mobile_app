import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Colors from '@/constants/colors';

interface CarouselProps {
  children: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showIndicator?: boolean;
  indicatorActiveColor?: string;
  indicatorInactiveColor?: string;
}

const { width } = Dimensions.get('window');

const Carousel: React.FC<CarouselProps> = ({
  children,
  autoPlay = true,
  interval = 3000,
  showIndicator = true,
  indicatorActiveColor = Colors.primary,
  indicatorInactiveColor = Colors.card,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  // ✅ FIX: Compatible with React Native's timer return type
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const indexRef = useRef(0);

  const scrollToIndex = (index: number) => {
    scrollViewRef.current?.scrollTo({
      x: index * width,
      animated: true,
    });
    setActiveIndex(index);
    indexRef.current = index;
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / width);
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
      indexRef.current = newIndex;
    }
  };

  useEffect(() => {
    if (autoPlay && children.length > 1) {
      timerRef.current = setInterval(() => {
        const nextIndex = (indexRef.current + 1) % children.length;
        scrollToIndex(nextIndex);
      }, interval);
    }

    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [autoPlay, children.length, interval]);

  if (!children || children.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {children.map((child, index) => (
          <View key={`carousel-item-${index}`} style={styles.slide}>
            {child}
          </View>
        ))}
      </ScrollView>

      {showIndicator && (
        <View style={styles.indicatorContainer}>
          {children.map((_, index) => (
            <View
              key={`indicator-${index}`}
              style={[
                styles.indicator,
                {
                  backgroundColor:
                    index === activeIndex
                      ? indicatorActiveColor
                      : indicatorInactiveColor,
                  width: index === activeIndex ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  scrollView: {
    width: '100%',
  },
  slide: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});

export default Carousel;
