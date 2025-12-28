import React, { useCallback, useRef, useState } from 'react';
import { LayoutRectangle, Pressable, Text, View } from 'react-native';

import GradientBackground from '../GradientBackground/LinearGradientBackground';
import DropdownMenu from './DropdownMenu';

interface DropdownProps {
  data: string[];
  value: string;
  onSelect: (item: string) => void;
  placeholder?: string;
  bgColor?: string | string[];
  textColor?: string;
  tickColor?: string;
  disabled?: boolean;
  height?: number;
}

const DropdownList = ({
  data,
  value,
  onSelect,
  placeholder = 'Select an option',
  bgColor = 'white',
  textColor = 'black',
  tickColor = 'blue',
  disabled = false,
  height = 200,
}: DropdownProps) => {
  const [visible, setVisible] = useState(false);
  const [triggerLayout, setTriggerLayout] = useState<LayoutRectangle | null>(
    null,
  );
  const triggerRef = useRef<View>(null);

  const openDropdown = useCallback(() => {
    if (disabled || !triggerRef.current) return;

    triggerRef.current.measure((x, y, width, height, pageX, pageY) => {
      setTriggerLayout({ x: pageX, y: pageY, width, height });
      setVisible(true);
    });
  }, [disabled]);

  const closeDropdown = useCallback(() => {
    setVisible(false);
  }, []);

  const handleSelect = useCallback(
    (item: string) => {
      onSelect(item);
      closeDropdown();
    },
    [onSelect, closeDropdown],
  );

  return (
    <>
      <View
        ref={triggerRef}
        onLayout={(e) => {
          if (!triggerLayout)
            setTriggerLayout({ ...e.nativeEvent.layout, x: 0, y: 0 });
        }}
        className="rounded-lg overflow-hidden relative"
      >
        <GradientBackground
          width={triggerLayout?.width || 0}
          height={triggerLayout?.height || 0}
          color={bgColor}
        />
        <Pressable
          onPress={visible ? closeDropdown : openDropdown}
          disabled={disabled}
          className="flex-row items-center justify-between px-4 py-3 rounded-lg min-h-[48px]"
          accessibilityRole="combobox"
          accessibilityState={{ expanded: visible, disabled }}
          accessibilityLabel={value || placeholder}
        >
          <Text
            className="text-base flex-1"
            style={{ color: textColor }}
            numberOfLines={1}
          >
            {value || placeholder}
          </Text>
          <Text className="text-xl font-bold ml-2" style={{ color: textColor }}>
            {visible ? '▲' : '▼'}
          </Text>
        </Pressable>
      </View>
      <DropdownMenu
        visible={visible}
        onClose={() => setVisible(false)}
        triggerLayout={triggerLayout}
        data={data}
        onSelect={handleSelect}
        selectedValue={value}
        height={height}
        bgColor={bgColor}
        textColor={textColor}
        tickColor={tickColor}
      />
    </>
  );
};

export default React.memo(DropdownList);
