import { useAppSelector } from '~/hooks';

export function useAuthUser() {
  return useAppSelector((state) => state.auth.currentUser);
}
