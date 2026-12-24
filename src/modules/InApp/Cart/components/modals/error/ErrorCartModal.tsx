import SimpleModal from '@src/components/modal/simple/SimpleModal';
import { View } from 'react-native';
import ErrorIcon from '@src/assets/svgs/error_icon.svg';
import TextDefault from '@src/components/texts/default/TextDefault';
import { appColors } from '@src/utils/appColors';
import { stylesGeneralCartModals } from '@src/modules/InApp/Cart/components/modals/generalStyles/stylesGeneralAccountComponents';
import TextTitleH4 from '@src/components/texts/h4/TextTitleH4';

export type ErrorCartModalType = {
  statesSimpleModal: {
    simpleModalState: boolean;
    changeSimpleModalState: React.Dispatch<React.SetStateAction<boolean>>;
  };
};

export function ErrorCartModal({ statesSimpleModal }: ErrorCartModalType) {
  return (
    <SimpleModal
      visibleStates={{
        visible: statesSimpleModal.simpleModalState,
        changeVisibleState: statesSimpleModal.changeSimpleModalState,
      }}
    >
      <View style={stylesGeneralCartModals.container}>
        <ErrorIcon width={150} height={150} color={appColors.red} />

        <View>
          <TextTitleH4>Could not manage the purchases</TextTitleH4>

          <TextDefault>Contact the support</TextDefault>
        </View>
      </View>
    </SimpleModal>
  );
}
