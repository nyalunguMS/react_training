
import { Bell, ChevronDown } from 'lucide-react';

function Header() {
  return (
    <header className="h-[105px] px-5 pt-[55px] pb-[10px] flex items-center justify-between">

      <div className="profile">
        <img
          className="w-8 h-8 rounded-full object-cover"
          src="https://th.bing.com/th/id/OIP.W3Uqiw2cTMVLK6jmfkPwyQHaJh?w=182&h=234&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
          alt="Profile"
        />
      </div>

      <div className="bg-white px-[14px] py-[10px] rounded-full flex items-center gap-[7px] text-sm">
        Abuja, Nigeria
        <ChevronDown size={16} />
      </div>

      <button className="bg-white border-0 p-[9px] rounded-full">
        <Bell size={22} />
      </button>

    </header>
  );
}

export default Header;
