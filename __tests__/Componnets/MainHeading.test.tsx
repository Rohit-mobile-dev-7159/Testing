import { render } from '@testing-library/react-native';

import MainHeading from '../../src/Componnets/MainHeading';

describe('MainHeading Component', () => {
  it('should render MainHeading component correctly', () => {
    const title = 'Main Heading Title';
    const { getByText } = render(<MainHeading title={title} />);
    const headingElement = getByText(title);
    expect(headingElement).toBeTruthy();
  });
  test('MainHeading matches snapshot', () => {
    const tree = render(<MainHeading />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
