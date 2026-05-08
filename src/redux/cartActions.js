export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const INCREASE_QTY = "INCREASE_QTY";
export const DECREASE_QTY = "DECREASE_QTY";
export const CLEAR_CART = "CLEAR_CART";

// ADD
export const addToCart = (item) => ({
  type: ADD_TO_CART,
  payload: item,
});

// REMOVE
export const removeFromCart = (id) => ({
  type: REMOVE_FROM_CART,
  payload: id,
});

// INCREASE
export const increaseQty = (id) => ({
  type: INCREASE_QTY,
  payload: id,
});

// DECREASE
export const decreaseQty = (id) => ({
  type: DECREASE_QTY,
  payload: id,
});

// CLEAR
export const clearCart = () => ({
  type: CLEAR_CART,
});