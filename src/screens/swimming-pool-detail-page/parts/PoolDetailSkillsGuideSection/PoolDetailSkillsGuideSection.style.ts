import styled, { css } from 'styled-components';

import { Section } from '~/ui/components/atoms';
import { minBreakpoint } from '~/utils/dimensions';

// The previous section already ends with its own bottom padding,
// so only 4rem is added on top.
// The bottom spacing to the footer is 8rem in total; on large screens
// the footer adds 2rem of its own padding.
export const SkillsGuideSection = styled(Section)`
  padding-top: 4rem;
  padding-bottom: 8rem;

  ${({ theme }) => css`
    @media (${minBreakpoint(theme.breakpoints.lg)}) {
      padding-bottom: 6rem;
    }
  `}
`;
