function SecretMessage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginTop: "10px"
        }}
      >
        <input
          type="checkbox"
          checked={show}
          onChange={() => setShow(!show)}
          style={{ width: "16px", height: "16px" }}
        />

        <span style={{ fontSize: "14px", fontWeight: "500" }}>
          Show Message
        </span>
      </div>

      {show && (
        <p style={{ marginTop: "10px", color: "#16a34a", fontWeight: "600" }}>
          🎉 This is a secret!
        </p>
      )}
    </div>
  );
}