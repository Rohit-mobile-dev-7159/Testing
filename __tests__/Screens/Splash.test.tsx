import { render } from '@testing-library/react-native';
import React from 'react';

import Splash from '../../src/Screens/Splash/Splash';

describe('Splash Component', () => {
  it('renders Splash screen correctly', () => {
    const { getByTestId, getByText } = render(<Splash />);

    expect(getByTestId('Splash')).toBeTruthy();
    expect(getByText('Splash')).toBeTruthy();
    expect(getByText('Welcome to the App!')).toBeTruthy();
  });
});
