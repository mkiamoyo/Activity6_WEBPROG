// Helpers for the Notebook: a "note" is a saved recipe card the user can edit.
// A note created by hearting a dish has a `dishId`; notes the user creates themselves do not.
export const noteFromDish = (dish) => ({
  id: `dish-${dish.id}`,
  dishId: dish.id,
  name: dish.name,
  ingredients: dish.estimate.ingredients ?? dish.ingredients,
  price: dish.estimate.price,
  prep: dish.estimate.prep,
  cook: dish.estimate.cook,
  total: dish.estimate.total,
})

export const blankNote = { name: '', ingredients: [], price: '', prep: '', cook: '', total: '' }
