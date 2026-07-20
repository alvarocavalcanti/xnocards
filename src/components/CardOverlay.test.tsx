import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import CardOverlay from './CardOverlay';

describe('CardOverlay', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the X card with correct text', () => {
    render(<CardOverlay card="X" onDismiss={vi.fn()} />);
    expect(screen.getByText('Stop')).toBeInTheDocument();
  });

  it('renders the N card with correct text', () => {
    render(<CardOverlay card="N" onDismiss={vi.fn()} />);
    expect(screen.getByText('Slow down')).toBeInTheDocument();
  });

  it('calls onDismiss after timer expires', () => {
    const onDismissMock = vi.fn();
    render(<CardOverlay card="O" onDismiss={onDismissMock} />);
    
    act(() => {
      vi.advanceTimersByTime(8000);
    });
    
    // Wait for the exit animation timeout
    act(() => {
      vi.advanceTimersByTime(500);
    });
    
    expect(onDismissMock).toHaveBeenCalled();
  });

  it('calls onDismiss when close button is clicked', () => {
    const onDismissMock = vi.fn();
    render(<CardOverlay card="X" onDismiss={onDismissMock} />);
    
    const closeButton = screen.getByLabelText('Dismiss card');
    fireEvent.click(closeButton);
    
    // Wait for exit animation
    act(() => {
      vi.advanceTimersByTime(500);
    });
    
    expect(onDismissMock).toHaveBeenCalled();
  });
});
