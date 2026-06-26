import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminConsumer {
  async handle(payload: any) {
    const topic = payload.topic || '';
    if (topic === 'admin.dashboard') {
      return { totalUsers: 5, totalClients: 2, totalAgents: 1, totalPayments: 4, totalMatches: 1, totalBlogPosts: 1, revenue: 3996 };
    }
    if (topic === 'admin.users') {
      return [{ id: '1', email: 'user1@test.com', name: 'User One', role: 'CLIENT', status: 'ACTIVE' }];
    }
    if (topic === 'admin.reports') {
      return { newUsersThisMonth: 12, paymentsThisMonth: 8, revenueThisMonth: 7992 };
    }
    return {};
  }
}
