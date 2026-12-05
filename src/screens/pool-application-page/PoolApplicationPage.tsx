import { useRouter } from 'next/router';

import { BreadcrumbsLayout } from '~/components/BreadcrumbsLayout';
import { useSwimmingPoolConfig } from '~/contexts/SwimmingPoolConfigContext';
import { Headline, MaxWidth } from '~/ui/components/atoms';
import {
  getSwimmingPoolCategoryName,
  getSwimmingPoolPath,
} from '~/utils/swimming-pool';

import { ApplicationsClosed } from './parts/ApplicationsClosed';

import { ApplicationForm } from './parts';

import * as S from './PoolApplicationPage.style';

interface PoolApplicationPageProps {
  categoryId: string;
  applicationsOpen: boolean;
}

export function PoolApplicationPage({
  categoryId,
  applicationsOpen,
}: PoolApplicationPageProps) {
  const router = useRouter();

  const swimmingPoolConfig = useSwimmingPoolConfig();
  const { id, name } = swimmingPoolConfig;
  const categoryName = getSwimmingPoolCategoryName(
    swimmingPoolConfig,
    categoryId
  );
  const poolPath = getSwimmingPoolPath(id);

  if (!applicationsOpen) {
    return (
      <ApplicationsClosed message="Přihlášky pro tento kurz zatím nejsou otevřené." />
    );
  }

  const breadcrumbs = [
    { label: 'Domů', href: '/' },
    { label: name, href: poolPath },
    {
      label: categoryName,
      href: `${poolPath}/${router.query.categoryId}`,
    },
    {
      label: 'Přihlášky',
      href: `${poolPath}/${router.query.categoryId}/prihlasky`,
    },
  ];

  return (
    <BreadcrumbsLayout breadcrumbs={breadcrumbs}>
      <S.ApplicationPageSection>
        <MaxWidth>
          <Headline>{categoryName}</Headline>
          <ApplicationForm categoryId={categoryId} />
        </MaxWidth>
      </S.ApplicationPageSection>
    </BreadcrumbsLayout>
  );
}
