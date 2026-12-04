import { NavigationResetType } from '@src/routes/AppRoutes';
import { postLoginUser } from '@src/services/user/login/methods/postLoginUser';

type LoginSubmitAndNavigateToHomeType = {
  userData: Parameters<typeof postLoginUser>[0];
  navigationReset: NavigationResetType;
};

export async function loginAndNavigateToHome({
  userData,
  navigationReset,
}: LoginSubmitAndNavigateToHomeType) {
  const response = await postLoginUser(userData);

  if (response?.messageSuccess) {
    navigationReset({
      index: 0,
      routes: [{ name: 'home' }],
    });
  }
}
