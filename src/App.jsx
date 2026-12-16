
import "./App.css";
import Countries from "./components/Countries/Countries";

function App() {

  return (
    <>
      <section id="center">
        <div className="ml-4">
          <p className="text-3xl">React countries</p>
          <Countries></Countries>
        </div>
      </section>
    </>
  );
}

export default App;
