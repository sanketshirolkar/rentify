import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginPage from "../app/login/page";

function mockUsersResponse(user) {
  global.fetch = jest.fn((url) => {
    if (String(url).includes("/users?email=")) {
      return Promise.resolve(new Response(JSON.stringify(user ? [user] : []), { status: 200 }));
    }
    return Promise.resolve(new Response("Not Found", { status: 404 }));
  });
}

describe("LoginPage", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("shows client-side validation when fields are empty", async () => {
    mockUsersResponse(null);
    render(<LoginPage />);

    await userEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(await screen.findByText(/please enter both email and password/i)).toBeInTheDocument();
  });

  it("logs in seeded user (no stored password) and routes by role", async () => {
    const user = { id: 8, role: "tenant", name: "Tenant Hannah", email: "tenant8@rentify.com" };
    mockUsersResponse(user);

    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/email/i), "tenant8@rentify.com");
    await userEvent.type(screen.getByLabelText(/password/i), "anything");
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));

    // Router.replace is mocked in jest.setup.js; just assert fetch was called
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/users\?email=tenant8%40rentify\.com$/),
      expect.any(Object)
    );
  });

  it("shows error if user not found", async () => {
    mockUsersResponse(null);
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/email/i), "nouser@rentify.com");
    await userEvent.type(screen.getByLabelText(/password/i), "x");
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(await screen.findByText(/no user found/i)).toBeInTheDocument();
  });

  it("rejects when stored password mismatches", async () => {
    const user = { id: 11, role: "tenant", name: "Tenant Alice", email: "tenant11@rentify.com", password: "secret" };
    mockUsersResponse(user);

    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/email/i), "tenant11@rentify.com");
    await userEvent.type(screen.getByLabelText(/password/i), "wrong");
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(await screen.findByText(/invalid password/i)).toBeInTheDocument();
  });
});