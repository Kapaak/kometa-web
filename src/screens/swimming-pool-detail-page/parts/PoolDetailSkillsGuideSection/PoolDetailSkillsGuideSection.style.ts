import styled, { css } from 'styled-components';

import { Section } from '~/ui/components/atoms';
import { minBreakpoint } from '~/utils/dimensions';

// The previous section already ends with its own bottom padding,
// so the guide adds only its own top spacing.
// The bottom spacing to the footer is 8rem in total; on large screens
// the footer adds 2rem of its own padding.
export const SkillsGuideSection = styled(Section)`
  padding-top: 0;
  padding-bottom: 8rem;

  ${({ theme }) => css`
    @media (${minBreakpoint(theme.breakpoints.lg)}) {
      padding-top: 0;
      padding-bottom: 6rem;
    }
  `}
`;
