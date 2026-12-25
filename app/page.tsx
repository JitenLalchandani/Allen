import NavBar from "./components/Navbar";
export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        color: "#111827",
      }}
      >
      <section className="page-content">
        <NavBar />
      </section>
    </main>
  );
}