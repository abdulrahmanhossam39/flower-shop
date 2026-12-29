export async function getData(path) {
  const port = process.env.PORT || 3000;
  const res = await fetch(`http://localhost:${port}/api/${path}`, { cache: "no-store" });
  return res.json();
}
