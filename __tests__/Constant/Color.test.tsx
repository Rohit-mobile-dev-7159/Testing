import colors from '../../src/Constant/Color';

describe('Colors theme object', () => {
  it('should export primary colors correctly', () => {
    expect(colors.primary).toBe('#0F766E');
    expect(colors.primaryLight).toBe('#99F6E4');
    expect(colors.primaryHighlight).toBe('#ECFDF5');
  });

  it('should export status colors correctly', () => {
    expect(colors.success).toBe('#16A34A');
    expect(colors.error).toBe('#DC2626');
    expect(colors.warning).toBe('#D97706');
    expect(colors.info).toBe('#0EA5E9');
  });

  it('should export neutral colors correctly', () => {
    expect(colors.white).toBe('#FFFFFF');
    expect(colors.black).toBe('#000000');
    expect(colors.darkText).toBe('#0F172A');
    expect(colors.grayText).toBe('#475569');
  });

  it('should have alias colors mapped correctly', () => {
    expect(colors.Orange).toBe(colors.primary);
    expect(colors.OrangeLight).toBe(colors.primaryLight);
    expect(colors.OrangeSoft).toBe(colors.primaryHighlight);
  });

  it('should contain all required color keys', () => {
    expect(colors).toHaveProperty('border');
    expect(colors).toHaveProperty('backdrop');
    expect(colors).toHaveProperty('shadow');
    expect(colors).toHaveProperty('successLight');
  });
});
