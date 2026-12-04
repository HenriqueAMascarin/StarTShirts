import { ScrollView, View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import InputDefault from '@src/components/inputs/Default/InputDefault';
import { useLoginSchema, typeLoginSchema } from '@src/modules/FirstSteps/Login/useLoginSchema';
import React from 'react';
import TextTitleH1 from '@src/components/texts/h1/TextTitleH1';
import PaddingContainer from '@src/components/containers/PaddingContainer';
import { globalStyles } from '@src/modules/FirstSteps/globalStyles';
import InputPassword from '@src/components/inputs/Password/InputPassword';
import LineObject from '@src/components/objects/line/LineObject';
import Checkbox from '@src/components/checkbox/Checkbox';
import StarIconTopIndex from '@src/modules/FirstSteps/components/StarIconTop/StarIconTopIndex';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import BottomContainer from '@src/components/containers/BottomContainer';
import BorderButton from '@src/components/buttons/border/BorderButton';
import DefaultButton from '@src/components/buttons/default/DefaultButton';
import { loginAndNavigateToHome } from '@src/modules/FirstSteps/utils/loginAndNavigateToHome';

export default function LoginIndex() {
  const {
    control: loginControl,
    handleSubmit: loginHandleSubmit,
    formState: { errors: loginErrors },
  } = useForm<typeLoginSchema>({ resolver: zodResolver(useLoginSchema), mode: 'onSubmit' });

  const navigation = useNavigation();

  const [checkboxState, changeCheckboxState] = useState(true);

  async function onLoginSubmit(formValues: typeLoginSchema) {
    const payload = { ...formValues, rememberMe: checkboxState };

    await loginAndNavigateToHome({
      userData: { ...payload },
      navigationReset: navigation.reset,
    });
  }

  function changeBtnMethod() {
    navigation.navigate('register');
  }

  function forgotPasswordFunction() {
    navigation.navigate('request-reset');
  }

  return (
    <ScrollView>
      <StarIconTopIndex />

      <PaddingContainer>
        <BottomContainer>
          <View style={{ marginBottom: 20 }}>
            <TextTitleH1>Welcome back</TextTitleH1>
          </View>

          <View>
            <View style={globalStyles.containerInputs}>
              <Controller
                control={loginControl}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputDefault
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    label="E-mail"
                    inputMode="email"
                    errors={loginErrors.email}
                    testID="emailInput"
                    required
                  />
                )}
              />

              <Controller
                control={loginControl}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputPassword
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    label="Password"
                    errors={loginErrors.password}
                    forgotPassword={{ hasForgotBtn: true, function: forgotPasswordFunction }}
                    testID="passwordInput"
                    required
                  />
                )}
              />
            </View>

            <View style={{ marginTop: 10 }}>
              <Checkbox
                stateValue={checkboxState}
                changeStateValueFn={changeCheckboxState}
                label="Remember me"
                style={{ marginBottom: 8 }}
              />

              <DefaultButton title="Login" onPressIn={loginHandleSubmit(onLoginSubmit)} />

              <LineObject text="or" />

              <BorderButton title="Create account" onPressIn={changeBtnMethod} />
            </View>
          </View>
        </BottomContainer>
      </PaddingContainer>
    </ScrollView>
  );
}
