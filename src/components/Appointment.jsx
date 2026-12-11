
import { CalendarDays, Clock, Phone } from 'lucide-react';

function Appointment() {
  return (
    <section className="mb-[25px]">

      <h3 className="text-[15px] font-semibold mb-3">
        Upcoming Schedule
      </h3>

      <div className="bg-[#2C87EA] rounded-[15px] p-[17px_15px] text-white min-h-[122px]">

        <div className="flex items-center gap-[9px]">

          <img
            className="w-9 h-9 rounded-full object-cover"
            src="https://th.bing.com/th/id/OIP.W2IbbZxm3TWxadhrl5W7CgAAAA?w=141&h=194&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
            alt="Doctor"
          />

          <div>
            <h4 className="text-sm font-medium">
              Elizabeth Henry
            </h4>

            <p className="text-xs mt-[3px] opacity-80">
              Nixon core hospital
            </p>
          </div>

          <button className="ml-auto border-0 bg-white text-[#2C87EA] rounded-full w-10 h-10 grid place-items-center">
            <Phone size={22} />
          </button>

        </div>

        <div className="flex justify-between gap-[5px] mt-[35px] text-[11px]">

          <span className="flex items-center gap-[5px]">
            <CalendarDays size={18} />
            November 30 2024
          </span>

          <span className="flex items-center gap-[5px]">
            <Clock size={18} />
            10:00 to 13:00
          </span>

        </div>

      </div>

    </section>
  );
}

export default Appointment;
