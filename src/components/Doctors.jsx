
import { Star } from 'lucide-react';

const doctors = [
  {
    name: 'Micah Felix',
    specialty: 'Cardiologist',
    rating: '4.9',
    image: 'https://th.bing.com/th/id/OIP.DERV3y7HkMo-XNQEUTJHqQHaK0?w=132&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
  },
  {
    name: 'Hulbert Colgate',
    specialty: 'Neurologist',
    rating: '4.8',
    image: 'https://th.bing.com/th/id/OIP.9gpHNKLGlV3ScWak3D_25gHaE7?w=254&h=188&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
  },
  {
    name: 'Sarah Williams',
    specialty: 'Dentist',
    rating: '4.8',
    image: 'https://th.bing.com/th/id/OIP.mPNxOGtUZO3NDqsMrXuNjwHaHa?w=178&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
  }
];

function Doctors() {
  return (
    <section className="flex flex-col gap-[15px]">

      {doctors.map((doctor) => (
        <div
          className="flex items-center gap-3 bg-white rounded-[15px] p-3 min-h-[60px]"
          key={doctor.name}
        >

          <img
            className="w-[37px] h-[37px] object-cover rounded-full"
            src={doctor.image}
            alt={doctor.name}
          />

          <div>
            <h4 className="text-sm font-medium mb-[5px]">
              {doctor.name}
            </h4>

            <p className="flex items-center gap-1 text-xs text-[#777]">
              <Star size={14} fill="#f5bd42" color="#f5bd42" />
              {doctor.rating} {doctor.specialty}
            </p>
          </div>

        </div>
      ))}

    </section>
  );
}

export default Doctors;
