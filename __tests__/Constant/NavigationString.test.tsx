import NavigationString from '../../src/Constant/NavigationString';

describe('NavigationString theme object', () => {
  it('should export Splash navigation string correctly', () => {
    expect(NavigationString.Splash).toBe('Splash');
    expect(NavigationString.Login).toBe('Login');
    expect(NavigationString.Home).toBe('Home');
  });
});
