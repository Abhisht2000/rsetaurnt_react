import MenuItem from '../components/MenuItem'

const menuItems = [
  {
    id: 1,
    name: 'Truffle Risotto',
    description: 'Arborio rice with black truffle, parmesan, and aged balsamic glaze.',
    price: 48,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Grilled Wagyu Steak',
    description: 'Prime A5 Wagyu, herb butter, truffle fries, red wine reduction.',
    price: 98,
    image: 'https://images.unsplash.com/photo-1603048297194-8f7d9e7f8a0d?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Lobster Thermidor',
    description: 'Canadian lobster in creamy cognac sauce with gruyere crust.',
    price: 72,
    image: 'https://images.unsplash.com/photo-1541599468175-2bdfeeb6cb9b?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Foie Gras Terrine',
    description: 'House-made foie gras with fig jam, brioche toast points.',
    price: 36,
    image: 'https://images.unsplash.com/photo-1605948561440-9d2103b4585a?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Beef Wellington',
    description: 'Filet mignon wrapped in prosciutto and mushroom duxelles.',
    price: 85,
    image: 'https://images.unsplash.com/photo-1606777156130-4fc58e783c60?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Caviar Service',
    description: 'Royal Ossetra caviar with traditional accompaniments.',
    price: 165,
    image: 'https://images.unsplash.com/photo-1606313566667-ddf1c0bbe9a1?w=400&h=300&fit=crop'
  }
]

const Menu = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
            Our Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A culinary journey featuring the finest ingredients and masterful preparation techniques.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map(item => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
