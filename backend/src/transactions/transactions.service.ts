import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, TransactionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { QueryTransactionsDto } from './dto/query-transactions.dto';
import { SummaryQueryDto } from './dto/summary-query.dto';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  private serialize(tx: {
    id: string;
    title: string;
    amount: Prisma.Decimal;
    date: Date;
    type: TransactionType;
    categoryId: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    category?: { id: string; name: string; type: TransactionType };
  }) {
    return {
      ...tx,
      amount: Number(tx.amount),
    };
  }

  private async assertCategoryBelongsToUser(
    userId: string,
    categoryId: string,
    type?: TransactionType,
  ) {
    const category = await this.prisma.category.findFirst({
      where: { id: categoryId, userId },
    });
    if (!category) {
      throw new BadRequestException('Invalid category');
    }
    if (type && category.type !== type) {
      throw new BadRequestException(
        `Category type must match transaction type (${type})`,
      );
    }
    return category;
  }

  private buildDateFilter(startDate?: string, endDate?: string) {
    if (!startDate && !endDate) return undefined;
    return {
      ...(startDate ? { gte: new Date(startDate) } : {}),
      ...(endDate ? { lte: new Date(endDate) } : {}),
    };
  }

  async create(userId: string, dto: CreateTransactionDto) {
    await this.assertCategoryBelongsToUser(userId, dto.categoryId, dto.type);

    const transaction = await this.prisma.transaction.create({
      data: {
        title: dto.title.trim(),
        amount: dto.amount,
        date: new Date(dto.date),
        type: dto.type,
        categoryId: dto.categoryId,
        userId,
      },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });

    return this.serialize(transaction);
  }

  async findAll(userId: string, query: QueryTransactionsDto) {
    const where: Prisma.TransactionWhereInput = {
      userId,
      ...(query.type ? { type: query.type } : {}),
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.search
        ? { title: { contains: query.search, mode: 'insensitive' } }
        : {}),
      ...(query.startDate || query.endDate
        ? { date: this.buildDateFilter(query.startDate, query.endDate) }
        : {}),
    };

    const transactions = await this.prisma.transaction.findMany({
      where,
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
    });

    return transactions.map((tx) => this.serialize(tx));
  }

  async findOne(userId: string, id: string) {
    const transaction = await this.prisma.transaction.findFirst({
      where: { id, userId },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }
    return this.serialize(transaction);
  }

  async update(userId: string, id: string, dto: UpdateTransactionDto) {
    const existing = await this.prisma.transaction.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw new NotFoundException('Transaction not found');
    }

    const nextType = dto.type ?? existing.type;
    const nextCategoryId = dto.categoryId ?? existing.categoryId;
    await this.assertCategoryBelongsToUser(userId, nextCategoryId, nextType);

    const transaction = await this.prisma.transaction.update({
      where: { id },
      data: {
        ...(dto.title !== undefined ? { title: dto.title.trim() } : {}),
        ...(dto.amount !== undefined ? { amount: dto.amount } : {}),
        ...(dto.date !== undefined ? { date: new Date(dto.date) } : {}),
        ...(dto.type !== undefined ? { type: dto.type } : {}),
        ...(dto.categoryId !== undefined
          ? { categoryId: dto.categoryId }
          : {}),
      },
      include: {
        category: { select: { id: true, name: true, type: true } },
      },
    });

    return this.serialize(transaction);
  }

  async remove(userId: string, id: string) {
    const existing = await this.prisma.transaction.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw new NotFoundException('Transaction not found');
    }
    await this.prisma.transaction.delete({ where: { id } });
    return { id };
  }

  async getSummary(userId: string, query: SummaryQueryDto) {
    const dateFilter = this.buildDateFilter(query.startDate, query.endDate);
    const where: Prisma.TransactionWhereInput = {
      userId,
      ...(query.type ? { type: query.type } : {}),
      ...(dateFilter ? { date: dateFilter } : {}),
    };

    const [aggregates, byCategory, trendRows] = await Promise.all([
      this.prisma.transaction.groupBy({
        by: ['type'],
        where,
        _sum: { amount: true },
      }),
      this.prisma.transaction.groupBy({
        by: ['categoryId', 'type'],
        where,
        _sum: { amount: true },
        _count: { _all: true },
      }),
      this.prisma.transaction.findMany({
        where,
        select: { date: true, amount: true, type: true },
        orderBy: { date: 'asc' },
      }),
    ]);

    const totalIncome = Number(
      aggregates.find((a) => a.type === TransactionType.INCOME)?._sum.amount ??
        0,
    );
    const totalExpenses = Number(
      aggregates.find((a) => a.type === TransactionType.EXPENSE)?._sum
        .amount ?? 0,
    );

    const categoryIds = [...new Set(byCategory.map((c) => c.categoryId))];
    const categories = categoryIds.length
      ? await this.prisma.category.findMany({
          where: { id: { in: categoryIds }, userId },
          select: { id: true, name: true, type: true },
        })
      : [];
    const categoryMap = new Map(categories.map((c) => [c.id, c]));

    const categoryBreakdown = byCategory.map((row) => ({
      categoryId: row.categoryId,
      categoryName: categoryMap.get(row.categoryId)?.name ?? 'Unknown',
      type: row.type,
      total: Number(row._sum.amount ?? 0),
      count: row._count._all,
    }));

    const trendMap = new Map<
      string,
      { date: string; income: number; expenses: number }
    >();
    for (const row of trendRows) {
      const key = row.date.toISOString().slice(0, 10);
      const entry = trendMap.get(key) ?? {
        date: key,
        income: 0,
        expenses: 0,
      };
      const amount = Number(row.amount);
      if (row.type === TransactionType.INCOME) {
        entry.income += amount;
      } else {
        entry.expenses += amount;
      }
      trendMap.set(key, entry);
    }

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      netSavings: totalIncome - totalExpenses,
      categoryBreakdown,
      spendingTrend: Array.from(trendMap.values()),
    };
  }
}
