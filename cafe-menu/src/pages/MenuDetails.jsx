import { useParams, Link } from 'react-router';

export default function MenuDetails({ menu }) {
  const { itemId } = useParams();
  const item = menu.find(entry => String(entry.id) === itemId);

  if (!item) {
    return (
      <div>
        <h2>Menu item not found</h2>
        <p>No menu item matches ID "{itemId}".</p>
        <Link to="/menu">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <p className="price">${item.price.toFixed(2)}</p>
      <p>{item.available ? 'Available' : 'Sold Out'}</p>
      <Link to="/menu">Back to Menu</Link>
    </div>
  );
}