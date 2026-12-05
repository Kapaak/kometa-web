import { SwimmingCategoryId } from '~/types';
import { SwimmingPoolApplicationConfig } from '~/types/swimming-pool';

import { KID_TEMPLATE_ID } from '../email';

// TODO(kravi-hora): use the pool's own Google spreadsheet, add the remaining
// categories, real lecture capacities and the verified sender.
// Until a category is listed here, its application page shows a "closed" message
// and lectures are shown from Sanity without occupancy.
export const kraviHoraApplicationConfig: SwimmingPoolApplicationConfig = {
  // For now the test tabs live in the Lužánky spreadsheet.
  spreadsheetId: process.env.NEXT_PUBLIC_SPREADSHEET_ID ?? '',
  categories: {
    [SwimmingCategoryId.FISH]: {
      // Tab "TEST KH - Rybičky".
      sheetTabId: 1296499602,
      templateId: KID_TEMPLATE_ID,
      // TODO(kravi-hora): real capacity.
      lectureCapacity: 10,
    },
  },
};
