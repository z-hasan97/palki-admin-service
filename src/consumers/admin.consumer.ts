import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, ApprovalStatus } from '../entities/user.entity';

@Injectable()
export class AdminConsumer {
  constructor(@InjectRepository(User) private readonly userRepo: Repository<User>) {}

  async handle(payload: any) {
    const topic = payload.topic || '';
    const data = payload.payload || payload;

    if (topic === 'admin.dashboard') {
      const totalUsers = await this.userRepo.count();
      const pendingApprovals = await this.userRepo.count({ where: { approvalStatus: ApprovalStatus.PENDING } as any });
      return { totalUsers, totalClients: 2, totalAgents: 1, totalPayments: 4, totalMatches: 1, pendingApprovals, revenue: 3996 };
    }

    if (topic === 'admin.pendingApprovals') {
      return this.userRepo.find({ where: { approvalStatus: ApprovalStatus.PENDING } as any });
    }

    if (topic === 'admin.approveUser') {
      await this.userRepo.update(data.userId, { approvalStatus: ApprovalStatus.APPROVED, approvedBy: data.adminId, approvedAt: new Date(), state: 'ACTIVE' } as any);
      return { message: 'User approved' };
    }

    if (topic === 'admin.rejectUser') {
      await this.userRepo.update(data.userId, { approvalStatus: ApprovalStatus.REJECTED, rejectionReason: data.reason, approvedBy: data.adminId } as any);
      return { message: 'User rejected', reason: data.reason };
    }

    return {};
  }
}