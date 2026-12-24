import TextDefault from '@src/components/texts/default/TextDefault';
import { Image, View, TouchableHighlight } from 'react-native';
import React from 'react';
import { stylesCartProductCard } from '@src/modules/InApp/Cart/components/cartProduct/styles/stylesCartProductCard.ts';
import ClickSVG from '@src/assets/svgs/click.svg';
import { useNavigation } from '@react-navigation/native';
import { firstLetterToUppercase } from '@src/utils/firstLetterToUppercase';
import { formatCurrency } from '@src/utils/formatCurrency';
import { PurchaseInterface } from '@src/services/product/purchases/types/genericTypes';

interface PurchasesCardType extends PurchaseInterface {
  index: number;
}

export default function PurchasesCard({
  title,
  price,
  size,
  uniqueId,
  quantityPrice,
  quantity,
  purchaseId,
  productWithColor,
  purchaseDate,
  index,
}: PurchasesCardType) {
  const navigation = useNavigation();

  const realQuantityPrice = formatCurrency(quantityPrice);

  const realPrice = formatCurrency(price);

  function onViewProduct() {
    navigation.navigate('home/product', { uniqueId });
  }

  return (
    <View
      style={[
        stylesCartProductCard.container,
        stylesCartProductCard.borderVertical,
        index != 0 && { borderTopWidth: 0 },
      ]}
    >
      <TouchableHighlight
        onPressIn={onViewProduct}
        style={stylesCartProductCard.imageContainerRounded}
      >
        <View
          style={[
            stylesCartProductCard.imageContainer,
            stylesCartProductCard.imageContainerRounded,
          ]}
        >
          <View style={stylesCartProductCard.clickSVGContainer}>
            <ClickSVG width={10} height={10} />
          </View>

          {productWithColor?.urlImage != null && (
            <Image
              alt={title}
              width={55}
              height={65}
              source={productWithColor?.urlImage}
              style={stylesCartProductCard.image}
            />
          )}
        </View>
      </TouchableHighlight>

      <View>
        <TextDefault style={stylesCartProductCard.normalText}>{title}</TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Color:
          <TextDefault style={stylesCartProductCard.infoText}>
            {` ${firstLetterToUppercase(productWithColor?.color)}`}
          </TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Size:
          <TextDefault
            style={stylesCartProductCard.infoText}
          >{` ${size?.toUpperCase()}`}</TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Quantity:
          <TextDefault style={stylesCartProductCard.infoText}>{` ${quantity}`}</TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Price:
          <TextDefault
            style={stylesCartProductCard.infoText}
          >{` ${realQuantityPrice}`}</TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Item:
          <TextDefault style={stylesCartProductCard.infoText}>{` #${uniqueId}`}</TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Purchase:
          <TextDefault style={stylesCartProductCard.infoText}>{` #${purchaseId}`}</TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Status:
          <TextDefault style={stylesCartProductCard.infoText}>{` Completed`}</TextDefault>
        </TextDefault>

        <TextDefault style={stylesCartProductCard.normalText}>
          Date:
          <TextDefault style={stylesCartProductCard.infoText}>{` ${purchaseDate}`}</TextDefault>
        </TextDefault>
      </View>

      <View style={stylesCartProductCard.realPriceContainer}>
        <TextDefault style={stylesCartProductCard.priceText}>{realPrice}</TextDefault>
      </View>
    </View>
  );
}
