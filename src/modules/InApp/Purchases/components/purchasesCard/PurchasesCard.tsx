import TextDefault from '@src/components/texts/default/TextDefault';
import { Image, View, TouchableHighlight } from 'react-native';
import React, { useMemo } from 'react';
import ClickSVG from '@src/assets/svgs/click.svg';
import { useNavigation } from '@react-navigation/native';
import { firstLetterToUppercase } from '@src/utils/firstLetterToUppercase';
import { formatCurrency } from '@src/utils/formatCurrency';
import { PurchaseInterface } from '@src/services/product/purchases/types/genericTypes';
import { stylesPurchasesCard } from '@src/modules/InApp/Purchases/components/purchasesCard/styles/stylesPurchasesCard';
import { dateFormat } from '@src/utils/dateFormat';
import { appColors } from '@src/utils/appColors';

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
  status,
  index,
}: PurchasesCardType) {
  const navigation = useNavigation();

  const realQuantityPrice = formatCurrency(quantityPrice);

  const realPrice = formatCurrency(price);

  function onViewProduct() {
    navigation.navigate('home/product', { uniqueId });
  }

  const statusColor = useMemo(() => {
    let objectColor: { color: string; label: 'Canceled' | 'Error' | 'Pending' | 'Completed' };

    const newStatus = status ?? '2';

    switch (newStatus) {
      case '1':
        objectColor = { color: appColors.grayish, label: 'Canceled' };

        break;
      case '2':
        objectColor = {
          color: appColors.red,
          label: 'Error',
        };

        break;
      case '3':
        objectColor = {
          color: appColors.orange,
          label: 'Pending',
        };

        break;
      case '4':
        objectColor = {
          color: appColors.green,
          label: 'Completed',
        };

        break;
    }

    return objectColor;
  }, [status]);

  return (
    <View
      style={[
        stylesPurchasesCard.container,
        stylesPurchasesCard.borderVertical,
        index != 0 && { borderTopWidth: 0 },
      ]}
    >
      <TouchableHighlight
        onPressIn={onViewProduct}
        style={stylesPurchasesCard.imageContainerRounded}
      >
        <View
          style={[stylesPurchasesCard.imageContainer, stylesPurchasesCard.imageContainerRounded]}
        >
          <View style={stylesPurchasesCard.clickSVGContainer}>
            <ClickSVG width={10} height={10} />
          </View>

          {productWithColor?.urlImage != null && (
            <Image
              alt={title}
              width={55}
              height={65}
              source={productWithColor?.urlImage}
              style={stylesPurchasesCard.image}
            />
          )}
        </View>
      </TouchableHighlight>

      <View style={stylesPurchasesCard.containerInfo}>
        <TextDefault style={stylesPurchasesCard.title}>{title}</TextDefault>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Color:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>
            {firstLetterToUppercase(productWithColor?.color)}
          </TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Size:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>{size?.toUpperCase()}</TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Quantity:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>{quantity}</TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Price:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>{realQuantityPrice}</TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Item:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>{`#${uniqueId}`}</TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Purchase:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>{`#${purchaseId}`}</TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Status:</TextDefault>

          <TextDefault style={[stylesPurchasesCard.infoText, { color: statusColor.color }]}>
            {statusColor.label}
          </TextDefault>
        </View>

        <View style={stylesPurchasesCard.containerWrap}>
          <TextDefault style={stylesPurchasesCard.normalText}>Date purchase:</TextDefault>

          <TextDefault style={stylesPurchasesCard.infoText}>{dateFormat(purchaseDate)}</TextDefault>
        </View>
      </View>

      <View style={stylesPurchasesCard.realPriceContainer}>
        <TextDefault style={stylesPurchasesCard.priceText}>{realPrice}</TextDefault>
      </View>
    </View>
  );
}
