import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import billetterieReducer from './slices/billetterieSlice';

const rootReducer = {
  auth: authReducer,
  ui: uiReducer,
  billetterie: billetterieReducer,
};

export default rootReducer;
