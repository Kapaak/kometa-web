import { useTheme } from 'styled-components';

import { useGetSharedDocuments } from '~/adapters/sharedDocumentsAdapter';
import { A, Text } from '~/ui/components/atoms';

export function GdprConsentLabel() {
  const {
    colors: { primary },
  } = useTheme();

  const { data: sharedDocuments } = useGetSharedDocuments();
  const gdprHref = sharedDocuments?.find(
    (document) => document.documentType === 'gdpr'
  )?.file;

  return (
    <Text>
      Souhlasím s{' '}
      {gdprHref ? (
        <Text as="span" color={primary.main}>
          <A href={gdprHref} rel="noopener noreferrer" target="_blank">
            GDPR
          </A>
        </Text>
      ) : (
        'GDPR'
      )}
      .
    </Text>
  );
}
