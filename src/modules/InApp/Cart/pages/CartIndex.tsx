import PaddingContainer from '@src/components/containers/PaddingContainer';
import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import LoadingScreen from '@src/components/suspense/loading/LoadingScreen';
import MainContainer from '@src/modules/InApp/components/containers/main/MainContainer';
import ManagementPagesContainerWithTitle from '@src/modules/InApp/components/containers/ManagementPagesWithTitle/ManagementPagesContainerWithTitle';
import ListIsEmptyMessages from '@src/modules/InApp/components/emptyList/ListIsEmptyMessages';
import { stylesCartProductsContent } from '@src/modules/InApp/Cart/styles/stylesCartProductsContent';
import CartProductCard from '@src/modules/InApp/Cart/components/cartProduct/CartProductCard';
import { getCartProducts } from '@src/services/product/cart/methods/getCartProducts';
import TextDefault from '@src/components/texts/default/TextDefault';
import DefaultButton from '@src/components/buttons/default/DefaultButton';
import { formatCurrency } from '@src/utils/formatCurrency';
import { useFocusEffect } from '@react-navigation/native';
import { putPurchases } from '@src/services/product/purchases/methods/putPurchases';
import { ErrorCartModal } from '@src/modules/InApp/Cart/components/modals/error/ErrorCartModal';
import { LoadingCartModal } from '@src/modules/InApp/Cart/components/modals/loading/LoadingCartModal';
import { SuccessCartModal } from '@src/modules/InApp/Cart/components/modals/success/SuccessCartModal';

function ProductsCartContent() {
  const [cartProducts, changeCartProducts] = useState<Awaited<ReturnType<typeof getCartProducts>>>({
    total: 0,
    cartWithProducts: [],
  });

  async function getCartProductsAndSetToState() {
    const reponseCartProductsData = await getCartProducts({});

    changeCartProducts(reponseCartProductsData);
  }

  useFocusEffect(
    useCallback(() => {
      getCartProductsAndSetToState();
    }, []),
  );

  const hasSomeCartProduct = useMemo(
    () => cartProducts?.cartWithProducts != null && cartProducts?.cartWithProducts?.length > 0,
    [cartProducts],
  );

  const [loadingModalState, changeLoadingModalState] = useState(false);

  const [successModalState, changeSuccessModalState] = useState(false);

  const [errorModalState, changeErrorModalState] = useState(false);

  async function onCheckout() {
    changeLoadingModalState(true);

    const arrayUniqueIds = cartProducts?.cartWithProducts.map((product) => product.uniqueId);

    arrumar o tamanho fixo para baixo dos modais
    testar o modal de erro

    // To do a little delay - like a real API
    setTimeout(async () => {
      const responsePurchases = await putPurchases({ arrayUniqueIds });

      changeLoadingModalState(false);

      if (responsePurchases?.messageSuccess) {
        changeSuccessModalState(true);
      } else if (responsePurchases?.errors) {
        changeErrorModalState(true);
      }

      await getCartProductsAndSetToState();
    }, 2000);
  }

  return (
    <>
      <LoadingCartModal
        statesSimpleModal={{
          simpleModalState: loadingModalState,
          changeSimpleModalState: changeLoadingModalState,
        }}
      />

      <SuccessCartModal
        statesSimpleModal={{
          simpleModalState: successModalState,
          changeSimpleModalState: changeSuccessModalState,
        }}
      />

      <ErrorCartModal
        statesSimpleModal={{
          simpleModalState: errorModalState,
          changeSimpleModalState: changeErrorModalState,
        }}
      />

      <MainContainer>
        <PaddingContainer>
          <ManagementPagesContainerWithTitle title={'Your cart'}>
            <View style={stylesCartProductsContent.container}>
              {hasSomeCartProduct ? (
                <View>
                  <View style={stylesCartProductsContent.containerProducts}>
                    {cartProducts?.cartWithProducts?.map((cartProduct, cartKeyProduct) => {
                      return (
                        <CartProductCard
                          {...cartProduct}
                          key={cartKeyProduct}
                          index={cartKeyProduct}
                          getCartProductsAndSetToState={getCartProductsAndSetToState}
                        />
                      );
                    })}
                  </View>

                  <View style={stylesCartProductsContent.containerPrice}>
                    <TextDefault style={stylesCartProductsContent.containerPriceText}>
                      Total
                    </TextDefault>

                    <TextDefault style={stylesCartProductsContent.containerPriceText}>
                      {formatCurrency(cartProducts?.total)}
                    </TextDefault>
                  </View>

                  <DefaultButton
                    title="Checkout"
                    onPressIn={onCheckout}
                    textProps={{ style: stylesCartProductsContent.checkoutBtn }}
                  />
                </View>
              ) : cartProducts != null ? (
                <ListIsEmptyMessages
                  title="Your cart is empty."
                  subtitle="Add items to your cart by shopping the site."
                />
              ) : (
                <LoadingScreen />
              )}
            </View>
          </ManagementPagesContainerWithTitle>
        </PaddingContainer>
      </MainContainer>
    </>
  );
}

export default function CartIndex() {
  return <ProductsCartContent />;
}
