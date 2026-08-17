import "./App.css";
import Counter from "./Components/Class/Counter";
import Private from "./Components/Auth/Private";
import Profile from "./Components/Auth/Profile";
import List from "./Components/generics/List";
import RandomNumber from "./Components/Restriction/RandomNumber";
import Toast from "./Components/TemplateLiterals/Toast";
import CustomButton from "./Components/html/Button";
import Text from "./Components/Polymorphic/Text";

function App() {
  const person = {
    firstName: "Amir",
    lastName: "Korouni",
  };

  const nameList = [
    {
      firstName: "Amir",
      lastName: "Korouni",
    },
    {
      firstName: "Bruce",
      lastName: "Wayne",
    },
    {
      firstName: "Yasaman",
      lastName: "Korouni",
    },
  ];

  return (
    <div className="App">
      <Counter message="Hello Amir Korouni." />
      <Private isLogged={true} component={Profile} />

      <List
        items={[
          {
            id: 1,
            first: "Bruce",
            last: "Wayne",
          },
          {
            id: 2,
            first: "Clark",
            last: "Kent",
          },
          {
            id: 3,
            first: "Princess",
            last: "Diana",
          },
        ]}
        Click={(item) => console.log(item.first)}
        renderItem={(item) => (
          <p>
            {item.first} , {item.last}
          </p>
        )}
      />
      <RandomNumber value={10} isPositive={true} />
      <Toast position="center" />
      <CustomButton variant="secondary">Hello Man. How are you</CustomButton>
      <Text size="lg" color="primary">
        Heading
      </Text>
      <Text As="button" color="primary" size="md">
        Click me
      </Text>
      <Text As="h1" color="primary" size="md">
        Heey man
      </Text>
      <Text As="label" htmlFor="someId" color="primary" size="md">
        Heey man
      </Text>
    </div>
  );
}

export default App;
