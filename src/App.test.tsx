import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { App } from './App';
import { navigation } from './content/profile';

test('every navigation link has a section to go to', () => {
  const { container } = render(<App />);
  for (const { id } of navigation) {
    expect(container.querySelector(`section#${id}`), id).not.toBeNull();
  }
});

test('records filed offline wait, then sync once the network is back', async () => {
  const user = userEvent.setup();
  render(<App />);
  const demo = within(screen.getByRole('group', { name: 'Offline sync demo' }));
  const network = demo.getByRole('switch', { name: 'Network' });

  await user.click(network);
  await user.click(demo.getByRole('button', { name: 'File a record' }));
  await user.click(demo.getByRole('button', { name: 'File a record' }));
  expect(demo.getByRole('status').textContent).toBe('2 records saved on this device');
  expect(demo.getAllByText('Waiting')).toHaveLength(2);

  await user.click(network);
  await demo.findByText('Everything is synced', undefined, { timeout: 3000 });
  expect(demo.queryByText('Waiting')).toBeNull();
});
