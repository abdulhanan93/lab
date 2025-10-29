// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-semibold mb-6">About Our Lab</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <img src="/lab1.jpg" alt="Lab Image 1" className="rounded" />
        <img src="/lab2.jpg" alt="Lab Image 2" className="rounded" />
        <img src="/lab3.jpg" alt="Lab Image 3" className="rounded" />
      </div>
      <p className="text-lg leading-relaxed">
        Chugtai Lab is committed to providing accurate and timely diagnostic services.
        We use state-of-the-art equipment and experienced staff to ensure that every test
        we conduct meets international quality standards. Our network extends across
        many regions, facilitating easy access to healthcare. We believe in transparency,
        compassion, and superior service for all patients.
      </p>
    </div>
  );
}
