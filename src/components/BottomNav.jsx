
import {
  Home,
  Bookmark,
  History,
  CircleUserRound
} from 'lucide-react';

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Bookmark', icon: Bookmark },
  { name: 'History', icon: History },
  { name: 'Me', icon: CircleUserRound }
];

function BottomNav() {
  return (
    <nav className="absolute bottom-0 left-0 w-full h-[75px] bg-white flex justify-around items-center border-t border-[#eee]">

      {navigation.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.name}
            className={`flex flex-col items-center gap-1 text-xs ${
              index === 0 ? 'text-[#182737]' : 'text-[#92949a]'
            }`}
          >
            <Icon size={23} />
            <span>{item.name}</span>
          </div>
        );
      })}

    </nav>
  );
}

export default BottomNav;
