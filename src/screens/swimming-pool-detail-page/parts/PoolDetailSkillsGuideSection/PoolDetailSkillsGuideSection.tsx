import { SwimmingSkillsGuide } from '~/components/SwimmingSkillsGuide';
import { useSwimmingPoolConfig } from '~/contexts/SwimmingPoolConfigContext';
import { MaxWidth } from '~/ui/components/atoms';

import * as S from './PoolDetailSkillsGuideSection.style';

export function PoolDetailSkillsGuideSection() {
  const { swimmingSkillsGuideUrl } = useSwimmingPoolConfig();

  if (!swimmingSkillsGuideUrl) return null;

  return (
    <S.SkillsGuideSection>
      <MaxWidth>
        <SwimmingSkillsGuide href={swimmingSkillsGuideUrl} />
      </MaxWidth>
    </S.SkillsGuideSection>
  );
}
