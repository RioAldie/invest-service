import { Injectable } from '@nestjs/common';
import { CreateInvestmentDto } from './investments.dto';
import { PrismaService } from 'prisma/prisma.service';
import { UpdateInvestmentDto } from './investments.dto';
@Injectable()
export class InvestmentsService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateInvestmentDto) {
    return this.prisma.investment.create({
      data,
    });
  }

  findAll(userId: string) {
    return this.prisma.investment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string) {
    return this.prisma.investment.findUnique({
      where: { id },
    });
  }

  update(id: string, data: UpdateInvestmentDto) {
    return this.prisma.investment.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.investment.delete({
      where: { id },
    });
  }
}
