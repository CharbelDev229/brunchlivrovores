import checkoutReducer from './slices/checkoutSlice';
import ticketCatalogReducer from './slices/ticketCatalogSlice';
import uiReducer from './slices/uiSlice';

const rootReducer = {
  checkout:      checkoutReducer,
  ticketCatalog: ticketCatalogReducer,
  ui:            uiReducer,
};

export default rootReducer;
