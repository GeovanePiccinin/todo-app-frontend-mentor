import "@testing-library/jest-dom";
import { server } from "./server";
import { resetTestState } from "./handlers";

// Start MSW before all tests
beforeAll(() => server.listen());

beforeEach(() => resetTestState());
// Reset handlers after each test
afterEach(() => {
  server.resetHandlers();
});

// Stop MSW after all tests
afterAll(() => server.close());
