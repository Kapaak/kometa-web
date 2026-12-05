import { render } from '@testing-library/react';

import { withTheme } from '~/ui/theme';

import { Headline } from './Headline';

describe('Headline', () => {
  it('should render successfully', () => {
    const { baseElement } = render(withTheme(<Headline>Headline</Headline>));

    expect(baseElement).toBeTruthy();
    expect(baseElement).toMatchSnapshot();
  });
});
