export default function Header() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 20px",
      background: "#020617",
      borderBottom: "1px solid #1e293b"
    }}>
    

      <div>
        <input
          type="text"
          placeholder="Search"
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "none"
          }}
        />
      </div>
    </div>
  );
}