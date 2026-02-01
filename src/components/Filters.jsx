export default function Filters({ products, filters, setFilters }) {
  const unique = (key) => [...new Set(products.map(p => p[key]))];

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
      <select onChange={e => setFilters({ ...filters, brand: e.target.value })}>
        <option value="">Brand</option>
        {unique("brand").map(b => <option key={b}>{b}</option>)}
      </select>

      <select onChange={e => setFilters({ ...filters, category: e.target.value })}>
        <option value="">Category</option>
        {unique("category").map(c => <option key={c}>{c}</option>)}
      </select>

      <select onChange={e => setFilters({ ...filters, rating: e.target.value })}>
        <option value="">Rating</option>
        {unique("rating").map(r =>
          <option key={r}>{Math.floor(r)}</option>
        )}
      </select>

      <select onChange={e => setFilters({ ...filters, price: e.target.value })}>
        <option value="">Max Price</option>
        {[200, 500, 1000].map(p => <option key={p}>{p}</option>)}
      </select>
    </div>
  );
}
