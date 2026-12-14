export type Category = 'pizza' | 'burger' | 'pasta' | 'sides' | 'drinks' | 'desserts'

export interface Dish {
  id: string
  name: string
  desc: string
  price: number
  category: Category
  veg: boolean
  /** Higher means ordered more often; used for "Popular" sorting. */
  popularity: number
  tag?: 'Bestseller' | 'New' | 'Spicy'
}

export interface Option {
  id: string
  label: string
  price: number
}

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: 'pizza', label: 'Pizza', icon: '🍕' },
  { id: 'burger', label: 'Burgers', icon: '🍔' },
  { id: 'pasta', label: 'Pasta', icon: '🍝' },
  { id: 'sides', label: 'Sides', icon: '🍟' },
  { id: 'drinks', label: 'Drinks', icon: '🥤' },
  { id: 'desserts', label: 'Desserts', icon: '🍨' },
]

const d = (id: string, name: string, desc: string, price: number, category: Category, veg: boolean, popularity: number, tag?: Dish['tag']): Dish => ({ id, name, desc, price, category, veg, popularity, tag })

export const MENU: Dish[] = [
  d('margherita', 'Margherita Pizza', 'Tomato, mozzarella and basil', 199, 'pizza', true, 88),
  d('farmhouse', 'Farmhouse Pizza', 'Capsicum, onion, tomato and mushroom', 249, 'pizza', true, 95, 'Bestseller'),
  d('pepperoni', 'Pepperoni Pizza', 'Loaded with pepperoni and cheese', 299, 'pizza', false, 90),
  d('paneer-pizza', 'Paneer Tikka Pizza', 'Tandoori paneer and onion', 279, 'pizza', true, 82, 'Spicy'),
  d('bbq-chicken-pizza', 'BBQ Chicken Pizza', 'Smoky chicken with barbecue sauce', 319, 'pizza', false, 74),
  d('classic-burger', 'Classic Burger', 'Juicy patty, lettuce and house sauce', 149, 'burger', false, 97, 'Bestseller'),
  d('cheese-burger', 'Cheese Burger', 'Double cheese and pickles', 169, 'burger', false, 84),
  d('veg-burger', 'Veggie Burger', 'Crisp vegetable patty and mint mayo', 119, 'burger', true, 80),
  d('chicken-burger', 'Crispy Chicken Burger', 'Fried chicken fillet and slaw', 179, 'burger', false, 86),
  d('alfredo', 'Creamy Alfredo', 'Fettuccine in a parmesan cream sauce', 199, 'pasta', true, 78),
  d('arrabiata', 'Penne Arrabbiata', 'Tomato, garlic and chilli', 189, 'pasta', true, 62, 'Spicy'),
  d('mac-cheese', 'Mac and Cheese', 'Baked and extra cheesy', 179, 'pasta', true, 72),
  d('fries', 'Salted Fries', 'Crisp golden fries', 79, 'sides', true, 93),
  d('peri-fries', 'Peri Peri Fries', 'Fries tossed in peri peri spice', 99, 'sides', true, 89, 'Spicy'),
  d('loaded-fries', 'Loaded Cheese Fries', 'Melted cheese and toppings', 139, 'sides', true, 70, 'New'),
  d('wedges', 'Potato Wedges', 'Skin-on wedges with a dip', 99, 'sides', true, 50),
  d('onion-rings', 'Onion Rings', 'Crunchy battered rings', 89, 'sides', true, 44),
  d('fried-chicken', 'Crispy Fried Chicken', 'Four crunchy pieces with a dip', 229, 'sides', false, 83, 'New'),
  d('momos', 'Veg Momos', 'Steamed dumplings with chutney', 99, 'sides', true, 87),
  d('garlic-bread', 'Garlic Bread', 'Buttery garlic and herbs', 99, 'sides', true, 81),
  d('wrap', 'Chicken Wrap', 'Chicken and salad in a soft tortilla', 159, 'sides', false, 55),
  d('sandwich', 'Grilled Cheese Sandwich', 'Toasted until golden', 109, 'sides', true, 46),
  d('cola', 'Iced Cola', 'Chilled and fizzy', 49, 'drinks', true, 85),
  d('lemonade', 'Fresh Lemonade', 'Lemon, mint and soda', 69, 'drinks', true, 64),
  d('cold-coffee', 'Cold Coffee', 'Blended with ice', 99, 'drinks', true, 68),
  d('milkshake', 'Chocolate Milkshake', 'Thick and rich', 129, 'drinks', true, 73),
  d('brownie', 'Chocolate Brownie', 'Warm and fudgy', 99, 'desserts', true, 79),
  d('waffle', 'Chocolate Waffle', 'Crisp waffle under chocolate sauce', 139, 'desserts', true, 65),
  d('donut', 'Sugar Glazed Donuts', 'Two soft glazed donuts', 89, 'desserts', true, 52),
  d('sundae', 'Ice Cream Sundae', 'Two scoops with sauce', 119, 'desserts', true, 60),
]

export const findDish = (id: string) => MENU.find((dish) => dish.id === id)

export const SIZES: Option[] = [
  { id: 'regular', label: 'Regular', price: 0 },
  { id: 'medium', label: 'Medium', price: 100 },
  { id: 'large', label: 'Large', price: 200 },
]

const EXTRAS: Partial<Record<Category, Option[]>> = {
  pizza: [{ id: 'cheese', label: 'Extra cheese', price: 60 }, { id: 'jalapeno', label: 'Jalapeños', price: 30 }, { id: 'olives', label: 'Olives', price: 30 }],
  burger: [{ id: 'cheese', label: 'Cheese slice', price: 30 }, { id: 'patty', label: 'Extra patty', price: 70 }],
  pasta: [{ id: 'cheese', label: 'Extra parmesan', price: 40 }, { id: 'bread', label: 'Garlic bread on the side', price: 60 }],
  sides: [{ id: 'dip', label: 'Extra dip', price: 20 }],
}

export const sizesFor = (dish: Dish): Option[] => (dish.category === 'pizza' ? SIZES : [])
export const extrasFor = (dish: Dish): Option[] => EXTRAS[dish.category] ?? []
