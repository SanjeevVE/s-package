
export default function Card({ title, children }) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        margin: '10px auto',
      }}
    >
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
