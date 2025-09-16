import { computeSomeThingExpensive } from "../../utils/utils";

const ExpensiveComponent = () => {
  const result = computeSomeThingExpensive();
  return <div data-testid="munnatest">{result}</div>;
};

export default ExpensiveComponent;
