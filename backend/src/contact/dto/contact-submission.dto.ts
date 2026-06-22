import { IsEmail, IsIn, IsOptional, IsString, Length, Matches } from 'class-validator';

export const allowedServices = ['executive', 'transformation', 'relationship', 'leadership'] as const;

export class ContactSubmissionDto {
  @IsString()
  @Length(2, 80)
  @Matches(/^[a-zA-Z .'-]+$/)
  name!: string;

  @IsEmail()
  @Length(5, 180)
  email!: string;

  @IsOptional()
  @IsString()
  @IsIn(allowedServices)
  service?: (typeof allowedServices)[number];

  @IsString()
  @Length(20, 3000)
  message!: string;

  @IsString()
  @Length(20, 10000)
  recaptchaToken!: string;

  @IsOptional()
  @IsString()
  @Length(0, 0)
  companyWebsite?: string;
}
