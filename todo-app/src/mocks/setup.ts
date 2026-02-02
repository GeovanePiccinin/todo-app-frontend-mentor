import "@testing-library/jest-dom";
import { useFilterStore } from "../store/useFilterStore";
import { useAuthStore } from "../store/useAuthStore";
import { server } from "./server";
import { resetTestState } from "./handlers";

// Start MSW before all tests
beforeAll(() => server.listen());

beforeEach(() => resetTestState());
// Reset handlers after each test
afterEach(() => {
  server.resetHandlers();
  useFilterStore.setState({
    filter: "all",
  });
  useAuthStore.setState(useAuthStore.getInitialState());
});

// Stop MSW after all tests
afterAll(() => server.close());
