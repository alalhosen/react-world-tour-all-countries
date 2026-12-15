
import "./App.css";
import Countries from "./components/Countries/Countries";

function App() {

  return (
    <>
      <section id="center">
        <div className="ml-4">
          <h1 className="text-3xl">React countries</h1>
          <Countries></Countries>
        </div>
      </section>
    </>
  );
}

export default App;
