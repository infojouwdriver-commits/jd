import { z } from 'zod';
import { companyRegistrationSchema } from './company-registration';

export const webCompanyRegistrationSchema = companyRegistrationSchema.safeExtend({
  plan_id:z.number().int().positive().optional(),
  activation_quote:z.number().int().nonnegative().optional(),
  referral:z.string().regex(/^(?:[0-9A-F]{12})?$/).optional(),
  company_password: companyRegistrationSchema.shape.company_password.or(z.literal('')),
  kbo_number: z.string().transform(value => value.trim().replace(/^BE\s*/i, ''))
    .pipe(companyRegistrationSchema.shape.kbo_number),
});
