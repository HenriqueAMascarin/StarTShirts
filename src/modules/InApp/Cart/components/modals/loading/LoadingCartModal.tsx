import SimpleModal from '@src/components/modal/simple/SimpleModal';
import LoadingSVG from '@src/assets/svgs/loading.svg';
import { Animated, View } from 'react-native';
import { appColors } from '@src/utils/appColors';
import { stylesGeneralCartModals } from '@src/modules/InApp/Cart/components/modals/generalStyles/stylesGeneralAccountComponents';
import TextTitleH4 from '@src/components/texts/h4/TextTitleH4';

export type LoadingCartModalType = {
  statesSimpleModal: {
    simpleModalState: boolean;
    changeSimpleModalState: React.Dispatch<React.SetStateAction<boolean>>;
  };
};

export function LoadingCartModal({ statesSimpleModal }: LoadingCartModalType) {
  const rotationOfLoadingSVGAnimatedValue = new Animated.Value(0);

  Animated.loop(
    Animated.timing(rotationOfLoadingSVGAnimatedValue, {
      toValue: 1,
      duration: 1700,
      useNativeDriver: false,
    }),
  ).start();

  const rotationAnimatedValue = rotationOfLoadingSVGAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SimpleModal
      visibleStates={{
        visible: statesSimpleModal.simpleModalState,
        changeVisibleState: statesSimpleModal.changeSimpleModalState,
      }}
      hasCloseIcon={false}
    >
      <View style={stylesGeneralCartModals.container}>
        <Animated.View style={{ transform: [{ rotate: rotationAnimatedValue }] }}>
          <LoadingSVG width={150} height={149} color={appColors.yellow} />
        </Animated.View>

        <TextTitleH4 style={stylesGeneralCartModals.title}>Preparing all items...</TextTitleH4>
      </View>
    </SimpleModal>
  );
}
