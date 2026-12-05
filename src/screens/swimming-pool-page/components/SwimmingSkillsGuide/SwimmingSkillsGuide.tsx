import { useSwimmingPoolConfig } from '~/contexts/SwimmingPoolConfigContext';
import { Button, Text } from '~/ui/components/atoms';

import * as S from './SwimmingSkillsGuide.style';

export function SwimmingSkillsGuide() {
  const { swimmingSkillsGuideUrl } = useSwimmingPoolConfig();

  if (!swimmingSkillsGuideUrl) return null;

  return (
    <S.SwimmingSkillsGuide>
      <Text align="center">
        Jaký jsem plavec? Který kurz je pro mě vhodný? Tady je malá nápověda
      </Text>
      <a
        href={swimmingSkillsGuideUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button variant="outlined">Plavecké schopnosti.pdf</Button>
      </a>
    </S.SwimmingSkillsGuide>
  );
}
