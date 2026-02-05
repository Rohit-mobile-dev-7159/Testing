import Variables from '../../src/Constant/Variable';

describe('Variables theme object', () => {
  it('should export MainBase variable correctly', () => {
    expect(Variables.MainBase).toBe('http://localhost:3000/');
  });
});
