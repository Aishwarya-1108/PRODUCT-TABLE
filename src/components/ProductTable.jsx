export default function ProductTable({ products, onDelete, onEdit }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Title</th>
          <th>Brand</th>
          <th>Category</th>
          <th>Price</th>
          <th>Rating</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>
              <input
                value={p.title}
                onChange={e => onEdit(p.id, e.target.value)}
              />
            </td>
            <td>{p.brand}</td>
            <td>{p.category}</td>
            <td>${p.price}</td>
            <td>{p.rating}</td>
            <td>
              <button onClick={() => onDelete(p.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
