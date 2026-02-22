import ButtonClickShow from "./components/ButtonClickShow";
import AgeValidation from "./components/AgeValidation";
import EvenNumberList from "./components/EvenNumberList";
import OddNumberCheck from "./components/OddNumberCheck";
import AddNumberArray from "./components/AddNumberArray";
import ShowTyping from "./components/showTyping";

function App() {
  return (
    <div>
      <center>
      <ShowTyping />
      <ButtonClickShow />
      <AgeValidation />
      <EvenNumberList />
      <OddNumberCheck />
      <AddNumberArray />
      </center>
    </div>
  );
}

export default App;
