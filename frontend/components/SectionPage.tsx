import Navbar from "./Navbar";

type SectionPageProps = {
  title: string;
};

export default function SectionPage({ title }: SectionPageProps) {
  return (
    <main className="section-page">
      <Navbar />
      <section className="section-page-content">
        <h1>{title}</h1>
      </section>
    </main>
  );
}