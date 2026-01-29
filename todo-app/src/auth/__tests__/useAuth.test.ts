import { act, cleanup } from "@testing-library/react";
import { renderHookWithProviders } from "../../tests/renderHookWithProviders";
import { useAuth } from "../useAuth";

describe("useAuth", () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    cleanup();
  });
  test("logs in with valid credentials", async () => {
    const { result } = renderHookWithProviders(() => useAuth());

    console.log(result);

    await act(async () => {
      await result.current.login("teste@email.com", "teste123456");
    });

    expect(result.current.user).toBeTruthy();
    expect(result.current.user?.email).toBe("teste@email.com");
  });

  test("throws error on invalid credentials", async () => {
    const { result } = renderHookWithProviders(() => useAuth());

    await expect(
      act(async () => {
        await result.current.login("wrong@test.com", "wrong");
      }),
    ).rejects.toThrow();
  });

  test("logs out correctly", async () => {
    const { result } = renderHookWithProviders(() => useAuth());

    console.log("firs result in the logout test", result);

    await act(async () => {
      await result.current.login("teste@email.com", "teste123456");
    });

    cleanup();

    const { result: result2 } = renderHookWithProviders(() => useAuth());

    console.log("second result in the logout test", result2);

    act(() => {
      result2.current.logout();
    });

    expect(result2.current.user).toBeNull();
  });
});
