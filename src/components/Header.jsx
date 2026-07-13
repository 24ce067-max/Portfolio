function Header({ myName }) {
  return (
    <header style={{ backgroundColor: "#282c34", color: "white", padding: "20px" }}>
      <h1>{myName}</h1>
      <p>Web Developer Portfolio</p>
    </header>
  );
}
export default Header;
