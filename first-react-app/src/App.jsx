import Button from "./components/Button";
import Heading from "./Heading";

function App() {
    return (
        <div>
            <Heading />
            <Button text="click me" variant="error" />
            <Button text="click me 1" variant="success" />
            <Button text="click me 2" variant="warning" />
            <Button text="click me 3" />
        </div>
    );
}

export default App;
