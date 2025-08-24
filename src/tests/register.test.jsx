import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RegisterPage from "../app/register/page";

function mockFetchSequence({ existingUsers = [], postOk = true } = {}) {
  global.fetch = jest.fn()
    // First call: /users?email=...
    .mockImplementationOnce((url) => {
      if (String(url).includes("/users?email=")) {
        return Promise.resolve(new Response(JSON.stringify(existingUsers), { status: 200 }));
      }
      return Promise.resolve(new Response("Not Found", { status: 404 }));
    })
    // Second call: POST /users
    .mockImplementationOnce((url, init) => {
      if (String(url).endsWith("/users") && init?.method === "POST") {
        return Promise.resolve(new Response(null, { status: postOk ? 201 : 500 }));
      }
      return Promise.resolve(new Response("Not Found", { status: 404 }));
    });
}

describe("RegisterPage", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("blocks duplicate email", async () => {
    mockFetchSequence({ existingUsers: [{ id: 99, email: "taken@rentify.com" }] });

    render(<RegisterPage />);

    await userEvent.type(screen.getByLabelText(/name/i), "New User");
    await userEvent.type(screen.getByLabelText(/^email$/i), "taken@rentify.com");
    await userEvent.type(screen.getByLabelText(/password/i), "secret");
    await userEvent.selectOptions(screen.getByLabelText(/role/i), "tenant");

    await userEvent.click(screen.getByRole("button", { name: /register/i }));

    expect(await screen.findByText(/already exists/i)).toBeInTheDocument();
  });

  it("creates user and shows success", async () => {
    mockFetchSequence({ existingUsers: [], postOk: true });

    render(<RegisterPage />);

    await userEvent.type(screen.getByLabelText(/name/i), "New User");
    await userEvent.type(screen.getByLabelText(/^email$/i), "new@rentify.com");
    await userEvent.type(screen.getByLabelText(/password/i), "secret");
    await userEvent.selectOptions(screen.getByLabelText(/role/i), "owner");

    await userEvent.click(screen.getByRole("button", { name: /register/i }));

    await waitFor(() => {
      expect(screen.getByText(/registered! you can now login/i)).toBeInTheDocument();
    });
  });
});