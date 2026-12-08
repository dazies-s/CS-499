import { useSearchParams } from 'react-router';
import MenuItem from '../components/MenuItem';
import OrderForm from '../components/OrderForm';
import CafeInspiration from '../components/CafeInspiration';

export default function Menu({
  menu,
  order,
  onAdd,
  onRemove,
  totalItems,
  onPlaceOrder
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') ?? 'drink';

  const visibleItems =
    category === 'all'
      ? menu
      : menu.filter(item => item.category === 'drink');

  function handleFilterChange(e) {
    setSearchParams({ category: e.target.value });
  }

  return (
    <div>
      <h2>{category === 'all' ? 'All Menu Items' : 'Drinks'}</h2>

      <label htmlFor="category-filter">Filter: </label>
      <select
        id="category-filter"
        value={category}
        onChange={handleFilterChange}
      >
        <option value="drink">Drinks Only</option>
        <option value="all">All Items</option>
      </select>

      {visibleItems.map(item => (
        <MenuItem
          key={item.id}
          id={item.id}
          name={item.name}
          description={item.description}
          price={item.price}
          available={item.available}
          count={order[item.id] ?? 0}
          onAdd={() => onAdd(item.id)}
          onRemove={() => onRemove(item.id)}
        />
      ))}

      <OrderForm totalItems={totalItems} onPlaceOrder={onPlaceOrder} />

      <CafeInspiration />
    </div>
  );
}