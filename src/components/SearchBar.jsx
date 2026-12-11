
import { Search, SlidersHorizontal } from 'lucide-react';

function SearchBar() {
  return (
    <div className="h-[52px] bg-white rounded-xl flex items-center px-3 gap-[10px] mb-[25px]">

      <Search size={21} color="#555" />

      <input
        type="text"
        placeholder="health packages"
        className="border-0 outline-none flex-1 min-w-0 text-sm"
      />

      <button className="border-0 bg-[#F1F0F5] p-[9px] rounded-lg">
        <SlidersHorizontal size={21} />
      </button>

    </div>
  );
}

export default SearchBar;
