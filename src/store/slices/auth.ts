import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { IAuthUser } from '~/lib/types/user';
import { LocalStorageService } from '~/services/localStorage.service';

const slice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: LocalStorageService.get('authUser') as Nullable<IAuthUser>,
  },
  reducers: {
    login: (auth, action: PayloadAction<IAuthUser>) => {
      const { email, accessToken, refreshToken } = action.payload;

      auth.currentUser = action.payload;

      LocalStorageService.set('authUser', { email, accessToken, refreshToken });
    },
    logout: (auth) => {
      auth.currentUser = null;

      LocalStorageService.remove('authUser');
    },
  },
});

export const authActions = slice.actions;
export const authReducer = slice.reducer;
