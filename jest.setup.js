import '@testing-library/jest-dom';
import 'whatwg-fetch';

// Very small mock for next/navigation router
jest.mock('next/navigation', () => {
  const replace = jest.fn();
  const push = jest.fn();
  const useRouter = () => ({ replace, push });
  return { useRouter, redirect: jest.fn() };
});