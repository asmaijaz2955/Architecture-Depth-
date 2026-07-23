import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from './Button';

test('renders the given label', async () => {
  const { getByText } = await render(<Button label="Sign in" onPress={() => {}} />);
  expect(getByText('Sign in')).toBeTruthy();
});

test('calls onPress when tapped', async () => {
  const onPress = jest.fn();
  const { getByText } = await render(<Button label="Sign in" onPress={onPress} />);

  await fireEvent.press(getByText('Sign in'));

  expect(onPress).toHaveBeenCalledTimes(1);
});
