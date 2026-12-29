import SimpleModal from '@src/components/modal/simple/SimpleModal';
import { View } from 'react-native';
import SuccessIcon from '@src/assets/svgs/success_icon.svg';
import TextDefault from '@src/components/texts/default/TextDefault';
import { appColors } from '@src/utils/appColors';
import { stylesGeneralCartModals } from '@src/modules/InApp/Cart/components/modals/generalStyles/stylesGeneralAccountComponents';
import TextTitleH4 from '@src/components/texts/h4/TextTitleH4';

export type SuccessCartModalType = {
  statesSimpleModal: {
    simpleModalState: boolean;
    changeSimpleModalState: React.Dispatch<React.SetStateAction<boolean>>;
  };
};

export function SuccessCartModal({ statesSimpleModal }: SuccessCartModalType) {
  return (
    <SimpleModal
      visibleStates={{
        visible: statesSimpleModal.simpleModalState,
        changeVisibleState: statesSimpleModal.changeSimpleModalState,
      }}
    >
      <View style={stylesGeneralCartModals.container}>
        <SuccessIcon width={150} height={150} color={appColors.yellow} />

        <View style={stylesGeneralCartModals.textContainer}>
          <TextTitleH4 style={stylesGeneralCartModals.title}>
            All items will be delivered
          </TextTitleH4>

          <TextDefault style={stylesGeneralCartModals.description}>
            Thanks for your choice!
          </TextDefault>
        </View>
      </View>
    </SimpleModal>
  );
}
