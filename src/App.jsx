import myPhoto from "./assets/cat.jpg";
import './App.css'

function App() {
  return (
    <div>
      <h2>Time to get started!</h2>

      <Task9
        firstName="Кристиян"
        lastName="Иванов"
        classInfo="12А клас · №15"
        image={myPhoto}
      />
      
      <Task9
        firstName="Мария"
        lastName="Петрова"
        classInfo="12А клас · №21"
        image={myPhoto}
      />

      <Task9
        firstName="Георги"
        lastName="Колев"
        classInfo="12А клас · №3"
        image={myPhoto}
      />
    </div>
  );
}

function Task9(props) {
  return (
    <header id="user">
      <h2>
        {props.firstName} {props.lastName}
      </h2>
      <p>{props.classInfo}</p>

      {props.image && <img src={props.image} alt="User" />}
    </header>
  );
}

export default App
