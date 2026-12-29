import { getData } from "../../api";

export default async function Bouquets() {
  const bouquets = await getData("bouquets");

  return (
    <>
      <h1>البوكيهات</h1>
      <div className="grid">
        {bouquets.map((b) => (
          <div key={b.id} className="card">
            <div className="icon">{b.icon}</div>
            <h2>{b.name}</h2>
            <p className="price">{b.price} جنيه</p>
          </div>
        ))}
      </div>
    </>
  );
}
