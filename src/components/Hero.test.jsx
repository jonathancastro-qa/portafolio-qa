import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Hero from './Hero';

describe('Hero Component', () => {
  it('renders the main title correctly', () => {
    render(<Hero />);
    const titleElement = screen.getByText(/Automating Quality,/i);
    expect(titleElement).toBeInTheDocument();
  });
});
