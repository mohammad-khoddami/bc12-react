import Button from "./components/Button";
import CheckLogin from "./components/check-login";
import Counter from "./components/counter";
import MyContent from "./components/my-content";
import Printer from "./components/printer";
import Products from "./components/products";

const buttons = [
    { title: "click me", variant: "error" },
    { title: "click me 1", variant: "success" },
    { title: "click me 2", variant: "warning" },
    { title: "click me 3" },
];

function App() {
    const handleClick = (index) => {
        console.log(`Clicked on me ${index}`);
    };

    return (
        <div>
            <MyContent>
                <p>
                    This is a <strong>Paragraph</strong>
                </p>
                <Button variant="success">
                    <p>This is p button</p>
                </Button>
            </MyContent>
            {buttons.map((item, i) => {
                return (
                    <Button
                        key={i}
                        text={item.title}
                        variant={item.variant}
                        whenClick={() => {
                            handleClick(i);
                        }}
                    />
                );
            })}
            <Button variant="success">
                <p>This is p button</p>
            </Button>
            <Counter />
            <Printer />
            <CheckLogin />
            <Products />
        </div>
    );
}

export default App;
