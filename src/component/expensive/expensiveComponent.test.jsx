import { render, screen } from "@testing-library/react";
import { computeSomeThingExpensive } from "../../utils/utils";
import ExpensiveComponent from "./expensiveComponent";

jest.mock("../../utils/utils");

test("Expensive Component", () => {
  computeSomeThingExpensive.mockReturnValueOnce(100);

  render(<ExpensiveComponent />);

  const element = screen.getByTestId("munnatest");
  expect(element).toBeInTheDocument();
  expect(element).toHaveTextContent(100);
});
