import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QTY,
  DECREASE_QTY,
  CLEAR_CART,
} from "./cartActions";

const initialState = {
  items: [],
};

const cartReducer = (state = initialState, action) => {
  let updatedItems;

  switch (action.type) {
    // ADD
    case ADD_TO_CART: {
      const item = action.payload;

      const existing = state.items.find((i) => i.id === item.id);

      if (existing) {
        updatedItems = state.items.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      } else {
        updatedItems = [...state.items, { ...item }];
      }

      return {
        ...state,
        items: updatedItems,
      };
    }

    // INCREASE
    case INCREASE_QTY:
      updatedItems = state.items.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      return {
        ...state,
        items: updatedItems,
      };

    // DECREASE
    case DECREASE_QTY:
      updatedItems = state.items
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

      return {
        ...state,
        items: updatedItems,
      };

    // REMOVE
    case REMOVE_FROM_CART:
      updatedItems = state.items.filter(
        (item) => item.id !== action.payload
      );

      return {
        ...state,
        items: updatedItems,
      };

    // CLEAR
    case CLEAR_CART:
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
};

export default cartReducer;