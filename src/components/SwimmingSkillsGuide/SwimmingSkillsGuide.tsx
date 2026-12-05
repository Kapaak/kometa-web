import { Button, Text } from '~/ui/components/atoms';

import * as S from './SwimmingSkillsGuide.style';

interface SwimmingSkillsGuideProps {
  href: string;
}

export function SwimmingSkillsGuide({ href }: SwimmingSkillsGuideProps) {
  return (
    <S.SwimmingSkillsGuide>
      <Text align="center">
        Jaký jsem plavec? Který kurz je pro mě vhodný? Tady je malá nápověda
      </Text>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Button variant="outlined">Plavecké schopnosti.pdf</Button>
      </a>
    </S.SwimmingSkillsGuide>
  );
}
