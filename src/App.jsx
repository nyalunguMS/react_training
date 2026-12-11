
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Appointment from './components/Appointment';
import Specialties from './components/Specialties';
import Doctors from './components/Doctors';
import BottomNav from './components/BottomNav';

function App() {
  return (
    <div className="min-h-screen flex justify-center items-center p-5 bg-[#B7BAC6] max-[480px]:p-0">

      <div className="w-full max-w-[390px] h-[844px] bg-[#F1F0F5] rounded-[30px] overflow-hidden relative shadow-[0_5px_25px_rgba(0,0,0,0.1)] max-[480px]:max-w-full max-[480px]:h-dvh max-[480px]:rounded-none">

        <Header />

        <main className="px-5 pt-[15px] pb-[100px] h-[calc(100%-70px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          <h1 className="text-[23px] leading-[1.3] mb-[17px] font-semibold">
            Find Your Desired
            <br />
            Health Solution
          </h1>

          <SearchBar />

          <Appointment />

          <Specialties />

          { <Doctors /> }

        </main>

        <BottomNav />

      </div>

    </div>
  );
}

export default App;
