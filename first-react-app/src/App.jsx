import Button from "./components/Button";
import MyContent from "./components/my-content";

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
        </div>
    );
}

export default App;
