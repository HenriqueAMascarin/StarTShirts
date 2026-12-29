import MainContainer from '@src/modules/InApp/components/containers/main/MainContainer';
import ManagementPagesContainerWithTitle from '@src/modules/InApp/components/containers/ManagementPagesWithTitle/ManagementPagesContainerWithTitle';
import PaddingContainer from '@src/components/containers/PaddingContainer';
import { useState, useCallback, useMemo } from 'react';
import { getPurchases } from '@src/services/product/purchases/methods/getPurchases';
import { useFocusEffect } from '@react-navigation/native';
import PurchasesCard from '@src/modules/InApp/Purchases/components/purchasesCard/PurchasesCard';
import ListIsEmptyMessages from '@src/modules/InApp/components/emptyList/ListIsEmptyMessages';
import LoadingScreen from '@src/components/suspense/loading/LoadingScreen';

function PurchasesContent() {
  const [purchasesArray, changePurchasesArray] = useState<null | Awaited<
    ReturnType<typeof getPurchases>
  >>(null);

  async function getPurchasesAndSetToState() {
    const newPurchases = await getPurchases();

    changePurchasesArray(newPurchases);
  }

  useFocusEffect(
    useCallback(() => {
      getPurchasesAndSetToState();
    }, []),
  );

  const hasSomePurchased = useMemo(
    () => purchasesArray != null && purchasesArray?.length > 0,
    [purchasesArray],
  );

  return (
    <>
      {hasSomePurchased ? (
        purchasesArray?.map((product, indexItem) => {
          return <PurchasesCard {...product} index={indexItem} key={indexItem} />;
        })
      ) : purchasesArray != null ? (
        <ListIsEmptyMessages
          title="Your purchases is empty."
          subtitle="Add items to your purchases by shopping the site."
        />
      ) : (
        <LoadingScreen />
      )}
    </>
  );
}

export default function PurchasesIndex() {
  return (
    <>
      <MainContainer>
        <PaddingContainer>
          <ManagementPagesContainerWithTitle title={'Purchases'}>
            <PurchasesContent />
          </ManagementPagesContainerWithTitle>
        </PaddingContainer>
      </MainContainer>
    </>
  );
}
