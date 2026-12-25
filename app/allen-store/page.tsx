import NavBar from "../components/Navbar";

export default function AllenStorePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        color: "#111827",
      }}
    >
      <NavBar />
      <section style={{ padding: "48px 24px", textAlign: "center" }}>
        <h1>ALLEN Store</h1>
      </section>
    </main>
  );
}