import {
  Animated,
  StyleProp,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import React, { ReactNode, useEffect, useRef } from 'react';
import CloseSVG from '@src/assets/svgs/close.svg';
import { stylesGlobalModal } from '@src/components/modal/stylesGlobalModal';
import { stylesSimpleModal } from '@src/components/modal/simple/styles/stylesSimpleModal';

type TypeDefaultModal = {
  children?: ReactNode;
  visibleStates: {
    visible: boolean;
    changeVisibleState: React.Dispatch<React.SetStateAction<boolean>>;
  };
  hasCloseIcon?: boolean;
  customModalContainerStyles?: StyleProp<ViewStyle>;
};

function ContentSimpleModal({
  children,
  visibleStates,
  hasCloseIcon,
  customModalContainerStyles,
}: TypeDefaultModal) {
  const animatedOpacity = useRef(new Animated.Value(0));

  useEffect(() => {
    if (visibleStates.visible) {
      Animated.sequence([
        Animated.timing(animatedOpacity.current, {
          toValue: 1,
          delay: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visibleStates.visible]);

  function closeSimpleModal() {
    if (hasCloseIcon) {
      Animated.sequence([
        Animated.timing(animatedOpacity.current, {
          toValue: 0,
          delay: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        visibleStates.changeVisibleState(!visibleStates.visible);
      });
    }
  }

  return (
    <Animated.View style={[stylesGlobalModal.container, { opacity: animatedOpacity.current }]}>
      <TouchableWithoutFeedback
        onPressIn={closeSimpleModal}
        style={stylesGlobalModal.backgroundTouchable}
      >
        <View style={stylesGlobalModal.backgroundTouchable} />
      </TouchableWithoutFeedback>

      <Animated.View
        style={[
          stylesSimpleModal.modalContainer,
          stylesGlobalModal.modalContainerShadow,
          { opacity: animatedOpacity.current },
          customModalContainerStyles,
        ]}
      >
        {hasCloseIcon && (
          <TouchableOpacity onPressIn={closeSimpleModal} style={stylesSimpleModal.closeBtn}>
            <CloseSVG width={23} height={23} />
          </TouchableOpacity>
        )}

        {children}
      </Animated.View>
    </Animated.View>
  );
}

export default function SimpleModal({
  children,
  visibleStates,
  hasCloseIcon = true,
  customModalContainerStyles,
}: TypeDefaultModal) {
  return (
    <>
      {visibleStates.visible && (
        <ContentSimpleModal {...{ visibleStates, hasCloseIcon, customModalContainerStyles }}>
          {children}
        </ContentSimpleModal>
      )}
    </>
  );
}
