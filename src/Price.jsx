export default function Price({ oldPrice, newPrice }) {
  let oldStyles = {
    textDecoration: "line-through",
    color: "#444",
    marginRight: "8px"
  };

  let newStyles = {
    fontWeight: "bold",
    color: "#000"
  };

  let styles = {
    backgroundColor: "#e0c367",
    height: "40px",
    width: "100%",
    borderBottomLeftRadius: "14px",
    borderBottomRightRadius: "14px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",   // Stick to bottom
    bottom: 0,
    left: 0
  };

  return (
    <div style={styles}>
      <span style={oldStyles}>{oldPrice}</span>
      <span style={newStyles}>{newPrice}</span>
    </div>
  );
}
