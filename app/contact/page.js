import { getData } from "../../api";

export default async function Contact() {
  const { address, phone } = await getData("contact");

  return (
    <>
      <h1>تواصل معنا</h1>
      <div className="card">
        <p>📍 العنوان: {address}</p>
        <p>📞 التليفون: <a href={`tel:${phone}`} dir="ltr">{phone}</a></p>
      </div>
    </>
  );
}
