// src/app/services/page.tsx
type Service = {
  img: string;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    img: '/trst1.jpg',
    title: 'Blood Test',
    description: 'Comprehensive blood panels and analyses.',
  },
  {
    img: '/test2.jpg',
    title: 'Pathology',
    description: 'Expert pathology services and reports.',
  },
  {
    img: '/test3.jpg',
    title: 'Radiology',
    description: 'High quality imaging services (X‑ray, MRI etc).',
  },
  {
    img: '/test4.jpg',
    title: 'Genetics',
    description: 'Genetic testing and screening services.',
  },
  {
    img: '/test5.jpg',
    title: 'Health Checkup',
    description: 'Comprehensive health check packages.',
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-semibold mb-8">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, idx) => (
          <div
            key={idx}
            className="bg-white shadow rounded p-6 flex flex-col items-center text-center"
          >
            <img src={s.img} alt={s.title} className="h-20 w-20 object-contain mb-4" />
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
