
import {
  HeartPulse,
  Brain,
  Bean,
  Activity
} from 'lucide-react';

const specialties = [
  {
    name: 'Heart',
    doctor: 'Doctor',
    icon: HeartPulse,
    color: '#dff2fb'
  },
  {
    name: 'Brain',
    doctor: 'Doctor',
    icon: Brain,
    color: '#fce8dc'
  },
  {
    name: 'Kidney',
    doctor: 'Doctor',
    icon: Bean,
    color: '#f7e3f7'
  },
  {
    name: 'Stomach',
    doctor: 'Doctor',
    icon: Activity,
    color: '#e8f5df'
  }
];

function Specialties() {
  return (
    <section className="mb-5">

      <div className="flex justify-between items-center">

        <h3 className="text-[15px] font-semibold mb-3">
          Doctors specialty
        </h3>

        <button className="border-0 bg-white rounded-full px-[13px] py-2 text-xs mb-[10px]">
          See all
        </button>

      </div>

      <div className="bg-[#182737] text-white rounded-[15px] px-2 py-[18px] flex justify-around text-center">

        {specialties.map((item) => {
          const Icon = item.icon;

          return (
            <div className="w-1/4" key={item.name}>

              <div
                className="w-[49px] h-[49px] rounded-full grid place-items-center mx-auto mb-2"
                style={{ backgroundColor: item.color }}
              >
                <Icon size={27} color="#5796ad" />
              </div>

              <p className="text-xs leading-[1.3]">
                {item.name}
                <br />
                {item.doctor}
              </p>

            </div>
          );
        })}

      </div>

      <div className="flex justify-center gap-[6px] my-[15px] mb-5">

        <span className="w-[6px] h-[6px] rounded-full bg-[#d9dce3]" />
        <span className="w-[6px] h-[6px] rounded-full bg-[#182737]" />
        <span className="w-[6px] h-[6px] rounded-full bg-[#d9dce3]" />

      </div>

    </section>
  );
}

export default Specialties;
