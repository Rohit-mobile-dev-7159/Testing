import colors from '../../src/Constant/Color';
import MainStyle from '../../src/Styles/MainStyle';

describe('MainStyle StyleSheet', () => {
  it('should define container style correctly', () => {
    expect(MainStyle.container).toMatchObject({
      flex: 1,
      backgroundColor: colors.white,
    });
  });

  it('should define containerWithPadding style correctly', () => {
    expect(MainStyle.containerWithPadding).toMatchObject({
      flex: 1,
      paddingHorizontal: 15,
    });
  });

  it('should define flex helpers correctly', () => {
    expect(MainStyle.flexBetween).toMatchObject({
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    });

    expect(MainStyle.flexRow).toMatchObject({
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    });

    expect(MainStyle.flexCloumn).toMatchObject({
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    });
  });

  it('should define left and right flex alignment correctly', () => {
    expect(MainStyle.flexLeft.justifyContent).toBe('flex-start');
    expect(MainStyle.flexRight.justifyContent).toBe('flex-end');
  });
});
