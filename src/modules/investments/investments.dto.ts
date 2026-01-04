export class CreateInvestmentDto {
  userId: string;
  name: string;
  startDate: Date;
  notes?: string;
}
export class UpdateInvestmentDto {
  name?: string;
  startDate?: Date;
  notes?: string;
}
