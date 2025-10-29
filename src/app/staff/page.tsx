// src/app/staff/page.tsx
type Doctor = {
  img: string;
  name: string;
  title: string;
  bio: string;
};

const doctors: Doctor[] = [
  {
    img: '/dr1.jpg',
    name: 'Dr. Amir',
    title: 'Pathologist',
    bio: 'Expert in pathology with 10 years experience in diagnostics.',
  },
  {
    img: '/dr2.jpg',
    name: 'Dr.bilal',
    title: 'Radiologist',
    bio: 'Specialist in imaging and radiology techniques.',
  },
  {
    img: '/dr3.jpg',
    name: 'Dr. Ch.asad',
    title: 'Geneticist',
    bio: 'Focused on genetic research and testing services.',
  },
];

const staffPics = [
  '/teami.jpg',
  '/team2.jpg',
  '/team4.jpg',
  '/team3.jpg',
];

export default function StaffPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-semibold mb-8">Our Doctors</h2>
      <div className="space-y-12 mb-12">
        {doctors.map((d, idx) => (
          <div key={idx} className="flex flex-col md:flex-row items-center gap-6">
            <img
              src={d.img}
              alt={d.name}
              className="w-48 h-48 object-cover rounded-full"
            />
            <div>
              <h3 className="text-2xl font-bold">{d.name}</h3>
              <h4 className="text-xl text-gray-600">{d.title}</h4>
              <p className="mt-2 text-gray-700">{d.bio}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-2xl font-semibold mb-4">All Staff</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {staffPics.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Staff ${idx + 1}`}
            className="w-full h-40 object-cover rounded"
          />
        ))}
      </div>
    </div>
  );
}
