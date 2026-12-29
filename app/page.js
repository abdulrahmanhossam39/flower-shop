import Link from "next/link";

export default function Home() {
  return (
    <section className="hero">
      <h1>زهور الربيع</h1>
      <p>ورد طازج لكل مناسبة</p>
      <Link href="/bouquets" className="button">شوف البوكيهات</Link>
    </section>
  );
}
