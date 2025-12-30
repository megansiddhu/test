
import Calendar from './components/Calendar';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="space-y-8">
        {/* <Calendar date={new Date(2020, 2, 23)} />
        <Calendar date={new Date(2022, 9, 3)} /> */}
        <Calendar date={new Date()} />
      </div>
    </div>
  );
}

export default App;