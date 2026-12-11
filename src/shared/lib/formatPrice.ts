export const formatPrice = (price: number) =>
  `${price.toString().replace(/\B(?=(\d{3})+$)/g, '\u00a0')}\u00a0so'm`
