import AdultSwimmerImage from '~/public/images/swimming-pool-detail/adult-female-swimmer.jpg';
import FirstLectureImage from '~/public/images/swimming-pool-detail/kid_in_pool.png';

import { CheckCircle } from '@phosphor-icons/react';

import { useSwimmingPoolConfig } from '~/contexts/SwimmingPoolConfigContext';
import { SwimmingCategoryId } from '~/types';
import { Headline, MaxWidth, Text, VerticalStack } from '~/ui/components/atoms';
import { IconText } from '~/ui/components/molecules';

import { useSwimmingPoolDetailPageContext } from '../../contexts/SwimmingPoolDetailPageContext';

import * as S from './PoolDetailFirstLectureSection.style';

export function PoolDetailFirstLectureSection() {
  const { categoryId } = useSwimmingPoolDetailPageContext();

  const { detailInformation, firstLectureImageAlt } = useSwimmingPoolConfig();

  const swimmingPoolDetailInformation =
    detailInformation?.[categoryId as SwimmingCategoryId];

  const image =
    categoryId === SwimmingCategoryId.ADULT
      ? AdultSwimmerImage
      : FirstLectureImage;

  const { arrivalTime, requiredEquipment, childHandoverProcess } =
    swimmingPoolDetailInformation?.initialLectureSection ?? {};

  if (!swimmingPoolDetailInformation?.initialLectureSection) return null;

  return (
    <S.FirstLectureSection>
      <MaxWidth>
        <S.FirstLectureContainer>
          <S.SectionWrapper>
            <S.ImageContainer>
              <S.Image
                src={image}
                alt={firstLectureImageAlt ?? 'Děti na první lekci plavání'}
                fill
              />
            </S.ImageContainer>

            <VerticalStack flex="1 1 50%" gap="2.4rem">
              <Headline color="inherit">První hodina</Headline>
              <S.DescriptionContainer>
                <Headline size="small" as="h3" color="inherit">
                  Co si mám vzít s sebou
                </Headline>

                <VerticalStack as="ul" gap="1rem">
                  {requiredEquipment?.items?.map((requiredItem) => (
                    <IconText
                      key={requiredItem}
                      icon={CheckCircle}
                      iconSize={17}
                      text={requiredItem}
                      as="li"
                    />
                  ))}
                </VerticalStack>

                {requiredEquipment?.description && (
                  <Text variant="body2">{requiredEquipment?.description}</Text>
                )}
              </S.DescriptionContainer>

              <S.DescriptionContainer>
                <Headline as="h3" size="small" color="inherit">
                  Kdy přijít
                </Headline>

                {arrivalTime?.descriptions?.map((description, index) => (
                  <Text variant="body2" key={index}>
                    {description}
                  </Text>
                ))}
              </S.DescriptionContainer>

              {childHandoverProcess?.descriptions && (
                <S.DescriptionContainer>
                  <Headline as="h3" size="small" color="inherit">
                    jak probíhá přebírání dětí
                  </Headline>
                  <VerticalStack gap="1rem">
                    {childHandoverProcess?.descriptions?.map(
                      (description, index) => (
                        <Text variant="body2" key={index}>
                          {description}
                        </Text>
                      )
                    )}
                  </VerticalStack>
                </S.DescriptionContainer>
              )}
            </VerticalStack>
          </S.SectionWrapper>
        </S.FirstLectureContainer>
      </MaxWidth>
    </S.FirstLectureSection>
  );
}
