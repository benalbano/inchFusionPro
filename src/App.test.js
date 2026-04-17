// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders 1inchFusion title', () => {
    render(<App />);
    const titleElement = screen.getByText(/1inchFusion/i);
    expect(titleElement).toBeInTheDocument();
});
