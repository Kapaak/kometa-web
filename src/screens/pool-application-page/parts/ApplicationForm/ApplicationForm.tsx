import { useRouter } from 'next/router';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';

import { useSendEmail } from '~/adapters/emailAdapter';
import { useAppendGoogleSheet } from '~/adapters/sheetAdapter';
import { useSwimmingPoolConfig } from '~/contexts/SwimmingPoolConfigContext';
import { SwimmingCategoryId } from '~/types';
import { Button, Flex } from '~/ui/components/atoms';
import { getDayAbbreviationWithoutDiacritics } from '~/utils/day';
import { isDevelopment } from '~/utils/environment';
import { calculatePriceAfterDiscount, getSemesterPrice } from '~/utils/price';
import {
  getSwimmingPoolCategoryName,
  getSwimmingPoolPath,
} from '~/utils/swimming-pool';

import { SuccessApplicationDialog } from '../../components';
import {
  AdultCourseForm,
  KidCourseForm,
  ScholarCourseForm,
} from '../../components/FormItems';
import { testEmail, testFormData } from '../../constants';
import { useApplicationFormContext } from '../../contexts/ApplicationFormContext';
import {
  AdultCourseFormFields,
  KidCourseFormFields,
  ScholarCourseFormFields,
} from '../../types';
import {
  prepareAdultSpreadsheetValues,
  prepareKidSpreadsheetValues,
  prepareSchoolSpreadsheetValues,
} from '../../utils/spreadsheet';

export type ApplicationFormValues =
  | KidCourseFormFields
  | AdultCourseFormFields
  | ScholarCourseFormFields;

interface ApplicationFormProps {
  categoryId: string;
}

export function ApplicationForm({ categoryId }: ApplicationFormProps) {
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const router = useRouter();

  const swimmingPoolConfig = useSwimmingPoolConfig();
  const { id: swimmingPoolId } = swimmingPoolConfig;

  const { lectures, getLectureById, preliminary, availableLecturesOptions } =
    useApplicationFormContext();

  const { appendGoogleSheet, isLoading } = useAppendGoogleSheet({
    swimmingPoolId,
    categoryId,
    preliminary,
  });

  const { sendEmail, isLoading: isSendingEmail } = useSendEmail();

  const form = useForm<ApplicationFormValues>({
    mode: 'all',
    reValidateMode: 'onChange',
    values: {
      lessonsPrice: getSemesterPrice({
        priceYear: lectures?.[0]?.priceYear,
        priceFirstHalf: lectures?.[0]?.priceFirstHalf,
        priceSecondHalf: lectures?.[0]?.priceSecondHalf,
        isAdultCategory: categoryId === SwimmingCategoryId.ADULT,
      }),
      gdprConsent: false,
      personalDataConsent: false,
      gender: undefined,
    },
  });
  const { handleSubmit, watch, getValues, reset } = form;

  const gdprConsent = watch('gdprConsent');
  const personalDataConsent = watch('personalDataConsent');

  const lectureId = watch('lessonsDayTime');
  const lectureById = getLectureById(lectureId ?? '');

  const isSchoolOrKindergartenCourse =
    categoryId === SwimmingCategoryId.KINDERGARTEN ||
    categoryId === SwimmingCategoryId.SCHOOL;

  const isKidCourse =
    categoryId === SwimmingCategoryId.BASIC ||
    categoryId === SwimmingCategoryId.ADVANCED ||
    categoryId === SwimmingCategoryId.CONDITION ||
    categoryId === SwimmingCategoryId.FISH ||
    categoryId === SwimmingCategoryId.DOLPHIN;

  const isAdultCourse = categoryId === SwimmingCategoryId.ADULT;

  const handleFormSubmit = async (data: ApplicationFormValues) => {
    const dataUpdated = {
      ...data,
      lessonsDayTime: `${getDayAbbreviationWithoutDiacritics(Number(lectureById?.dayId))}_${lectureById?.timeFrom}`,
    } as ScholarCourseFormFields & KidCourseFormFields & AdultCourseFormFields;

    let values: string[] = [];

    if (isSchoolOrKindergartenCourse) {
      values = prepareSchoolSpreadsheetValues(dataUpdated);
    } else if (isKidCourse) {
      values = prepareKidSpreadsheetValues(dataUpdated);
    } else if (isAdultCourse) {
      values = prepareAdultSpreadsheetValues(dataUpdated);
    }

    try {
      await appendGoogleSheet(values);

      await sendEmail({
        email: dataUpdated?.email ?? dataUpdated?.contactPersonEmail,
        firstName: dataUpdated?.firstName,
        lastName: dataUpdated?.lastName,
        swimmingPoolId,
        categoryId,
        dayId: Number(lectureById?.dayId),
        time: String(lectureById?.timeFrom),
        priceWithDiscount: Math.floor(
          calculatePriceAfterDiscount(
            dataUpdated.lessonsPrice ?? 0,
            lectureById?.discount ?? 0
          )
        ),
        category: getSwimmingPoolCategoryName(swimmingPoolConfig, categoryId),
      }).catch(() =>
        toast.error('Přihláška byla vytvořena, ale email se nepodařilo odeslat')
      );

      setShowSuccessDialog(true);
    } catch (error) {
      console.error('Error sending email or appending to Google Sheet:', error);
    }
  };

  const handleResendEmail = async () => {
    const { email, contactPersonEmail, firstName, lastName } =
      getValues() as ScholarCourseFormFields &
        KidCourseFormFields &
        AdultCourseFormFields;

    try {
      await sendEmail({
        email: email ?? contactPersonEmail,
        firstName,
        lastName,
        swimmingPoolId,
        categoryId,
        dayId: Number(lectureById?.dayId),
        time: String(lectureById?.timeFrom),
        priceWithDiscount: Math.floor(
          calculatePriceAfterDiscount(
            watch('lessonsPrice') ?? 0,
            lectureById?.discount ?? 0
          )
        ),
        category: getSwimmingPoolCategoryName(swimmingPoolConfig, categoryId),
      });

      setShowSuccessDialog(true);
    } catch {
      toast.error(
        'Email se nepodařilo odeslat. Pro zjištění stavu své přihlášky nás kontaktujte na emailu.'
      );
    }
  };

  const handleCloseSuccessDialog = () => {
    setShowSuccessDialog(false);
    reset();
  };

  return (
    <FormProvider {...form}>
      {showSuccessDialog && (
        <SuccessApplicationDialog
          open={showSuccessDialog}
          onClose={handleCloseSuccessDialog}
          onResendEmail={handleResendEmail}
          onHomePageReturn={() =>
            router.push(getSwimmingPoolPath(swimmingPoolId))
          }
          isResendingEmail={isSendingEmail}
        />
      )}
      <ToastContainer closeButton={false} />
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        {isSchoolOrKindergartenCourse && <ScholarCourseForm />}
        {isKidCourse && <KidCourseForm />}
        {isAdultCourse && <AdultCourseForm />}

        <Flex justify="flex-end" gap="1rem" padding="2rem 0 0">
          {isDevelopment && (
            <>
              <Button
                variant="outlined"
                type="button"
                onClick={() =>
                  reset({
                    ...testFormData,
                    // First free lecture of the category, or any lecture when all are full
                    lessonsDayTime:
                      availableLecturesOptions?.[0]?.value ?? lectures?.[0]?.id,
                  })
                }
              >
                Fill testing data
              </Button>
              <Button
                type="button"
                onClick={() =>
                  sendEmail({
                    ...testEmail,
                    swimmingPoolId,
                    categoryId,
                  })
                }
              >
                Send testing email
              </Button>
            </>
          )}
          <Button
            disabled={
              (!gdprConsent ||
                !personalDataConsent ||
                isLoading ||
                isSendingEmail) &&
              !showSuccessDialog
            }
            loading={(isLoading || isSendingEmail) && !showSuccessDialog}
          >
            Odeslat
          </Button>
        </Flex>
      </form>
    </FormProvider>
  );
}
