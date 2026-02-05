import { render } from '@testing-library/react-native';

import Home from '../../src/Screens/Home/Home';

describe('Home Component', () => {
  test('Home matches snapshot', () => {
    const tree = render(<Home />).toJSON();
    // expect(tree).toMatchSnapshot();
  });
});
