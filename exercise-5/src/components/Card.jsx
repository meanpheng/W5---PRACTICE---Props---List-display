export default function Card({ item }) {
  return (
    <li className="card">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.className}</p>
      <p className="hobby">{item.hobby}</p>
    </li>
  );
}