import AdvancedLecture from '~/public/images/swimming-pool/kravi-hora/service-advanced.jpeg';
import BasicLecture from '~/public/images/swimming-pool/kravi-hora/service-basic.jpeg';

import { SwimmingCategoryId } from '~/types';
import { PoolInformation } from '~/types/swimming-pool';

import { luzankyPoolDetailInformation } from '../luzanky/detail-information';

// Texts are taken from https://www.plavanikometa.cz/kravi-hora/ and its FAQ.

export const kraviHoraCategories = [
  SwimmingCategoryId.FISH,
  SwimmingCategoryId.DOLPHIN,
  SwimmingCategoryId.ADVANCED,
  SwimmingCategoryId.CONDITION,
];

// TODO(kravi-hora): dimensions, depth and temperature of both pools are not on the old website.
const LARGE_POOL = {
  poolLength: '25 m',
};

// Lesson length is the same as in Lužánky.
const DURATION = 55;

export const kraviHoraPoolDetailInformation: Partial<
  Record<SwimmingCategoryId, PoolInformation>
> = {
  [SwimmingCategoryId.FISH]: {
    image: BasicLecture,
    heroSection: {
      description:
        'Rybičky jsou neplavci od 3 let. Pomáháme překonat strach z vody. Formou her a zábavného plavání děti učíme základním plaveckým dovednostem, kopání nohou a udržení těla na hladině.',
      duration: DURATION,
    },
  },
  [SwimmingCategoryId.DOLPHIN]: {
    image: BasicLecture,
    heroSection: {
      description:
        'Delfínci jsou plavci, kteří se již učí základy plaveckých způsobů kraul a znak. Šikovné děti připravujeme na velký bazén.',
      duration: DURATION,
    },
  },
  [SwimmingCategoryId.ADVANCED]: {
    image: AdvancedLecture,
    heroSection: {
      description:
        'Šikovné děti přecházejí na velký 25m bazén na krajní dráhu. Chodí plavat 1 - 2x týdně. Zde se naučí tři plavecké způsoby (kraul, znak, prsa).',
      duration: DURATION,
      poolParameters: LARGE_POOL,
    },
  },
  [SwimmingCategoryId.CONDITION]: {
    image: AdvancedLecture,
    heroSection: {
      description:
        '„Plavu rád, ale nechci chodit na závody.“ Pro tyto děti je vhodné kondiční plavání. Plavci od 7 do 15 let, kteří již umí 3 základní styly, mohou plavat 1 - 3x týdně.',
      duration: DURATION,
      poolParameters: LARGE_POOL,
    },
    skillLevelSection:
      luzankyPoolDetailInformation[SwimmingCategoryId.CONDITION]
        ?.skillLevelSection,
  },
};
