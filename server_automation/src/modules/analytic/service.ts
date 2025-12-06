// src/modules/analytic/service.ts
import { CoreService } from '../../core/service';
import { Repository } from './repository';
import Model from './model';
import { Utility } from 'src/types/request';

import { Op, fn, col } from 'sequelize';

import Loan from '../loan/model';
import LoanStage from '../loan-stage/model';
import Stage from '../stage/model';
import Branch from '../branch/model';
import LoanType from '../loan-type/model';
import Borrower from '../borrower/model';

const repository = new Repository(Model);

class Service extends CoreService<Model> {
  protected repository = repository;

  // ----------------- HELPERS -----------------

  private buildLoanFilters(filter: Utility) {
    const where: Utility = {};
    const { fromDate, toDate, branchId, status } = filter;

    if (fromDate || toDate) {
      where.applicationDt = {};
      if (fromDate) where.applicationDt[Op.gte] = fromDate;
      if (toDate) where.applicationDt[Op.lte] = toDate;
    }

    if (branchId) {
      where.branchId = Number(branchId);
    }

    if (status && status !== 'all') {
      where.status = status;
    }

    return where;
  }

  private buildCustomerInclude(filter: Utility) {
    const { customerName } = filter;

    if (!customerName) return undefined;

    return {
      model: Borrower,
      as: 'borrower',
      attributes: [],
      where: {
        fullName: {
          [Op.iLike]: `%${customerName}%` 
        },
      },
    };
  }

  // ----------------- 1) LOANS BY TYPE -----------------

  public async getLoansByType(filter: Record<string, unknown> = {}) {
    const f = filter as Utility;
    const where = this.buildLoanFilters(f);
    const borrowerInclude = this.buildCustomerInclude(f);

    const include: Utility[] = [
      {
        model: LoanType,
        as: 'loanType',
        attributes: ['id', 'name'],
      },
    ];

    if (borrowerInclude) include.push(borrowerInclude);

    const rows = await Loan.findAll({
      attributes: [
        'loanTypeId',
        [fn('COUNT', col('Loan.id')), 'loanCount'],
      ],
      where,
      include,
      group: ['loanTypeId', 'loanType.id', 'loanType.name'],
      raw: true,
      nest: true,
    });

    return rows.map((row: Utility) => ({
      loanTypeId: row.loanTypeId,
      loanTypeName: row.loanType?.name || 'Unknown',
      count: Number(row.loanCount || 0),
    }));
  }

  // ----------------- 2) LOANS BY BRANCH -----------------

  public async getLoansByBranch(filter: Record<string, unknown> = {}) {
    const f = filter as Utility;
    const where = this.buildLoanFilters(f);
    const borrowerInclude = this.buildCustomerInclude(f);

    const include: Utility[] = [
      {
        model: Branch,
        as: 'branch',
        attributes: ['id', 'name'],
      },
    ];

    if (borrowerInclude) include.push(borrowerInclude);

    const rows = await Loan.findAll({
      attributes: [
        'branchId',
        [fn('COUNT', col('Loan.id')), 'loanCount'],
      ],
      where,
      include,
      group: ['branchId', 'branch.id', 'branch.name'],
      raw: true,
      nest: true,
    });

    return rows.map((row: Utility) => ({
      branchId: row.branchId,
      branchName: row.branch?.name || 'Unknown',
      count: Number(row.loanCount || 0),
    }));
  }

  // ----------------- 3) AVERAGE STAGE DURATION -----------------

  public async getStageDuration(filter: Record<string, unknown> = {}) {
    const f = filter as Utility;
    const { fromDate, toDate, branchId, status } = f;

    const whereStage: Utility = {
      actualDurationDays: {
        [Op.ne]: null 
      },
    };

    if (fromDate || toDate) {
      whereStage.startedAt = {};
      if (fromDate) whereStage.startedAt[Op.gte] = fromDate;
      if (toDate) whereStage.startedAt[Op.lte] = toDate;
    }

    const includeStage: Utility[] = [
      {
        model: Stage,
        as: 'stage',
        attributes: ['id', 'name'],
      },
      {
        model: Loan,
        as: 'loan',
        attributes: [],
        where: {},
      },
    ];

    if (branchId) includeStage[1].where.branchId = Number(branchId);
    if (status && status !== 'all') includeStage[1].where.status = status;

    const rows = await LoanStage.findAll({
      attributes: [
        'stageId',
        [fn('AVG', col('actual_duration_days')), 'avgDurationDays'],
      ],
      where: whereStage,
      include: includeStage,
      group: ['stageId', 'stage.id', 'stage.name'],
      raw: true,
      nest: true,
    });

    return rows.map((row: Utility) => ({
      stageId: row.stageId,
      stageName: row.stage?.name || 'Unknown',
      avgDurationDays: Number(row.avgDurationDays || 0),
    }));
  }

  // ----------------- 4) KPI BREACHES TABLE -----------------

  public async getKpiBreaches(filter: Record<string, unknown> = {}) {
    const f = filter as Utility;
    const { fromDate, toDate, branchId, status, customerName } = f;

    const whereStage: Utility = {
      breachedKpi: true,
    };

    if (fromDate || toDate) {
      whereStage.completedAt = {};
      if (fromDate) whereStage.completedAt[Op.gte] = fromDate;
      if (toDate) whereStage.completedAt[Op.lte] = toDate;
    }

    const loanInclude: Utility = {
      model: Loan,
      as: 'loan',
      include: [
        {
          model: Branch, as: 'branch' 
        },
        {
          model: LoanType, as: 'loanType' 
        },
      ],
      where: {},
    };

    if (branchId) loanInclude.where.branchId = Number(branchId);
    if (status && status !== 'all') loanInclude.where.status = status;

    if (customerName) {
      loanInclude.include.push({
        model: Borrower,
        as: 'borrower',
        where: {
          fullName: {
            [Op.iLike]: `%${customerName}%` 
          },
        },
      });
    }

    const rows = await LoanStage.findAll({
      where: whereStage,
      include: [
        {
          model: Stage, as: 'stage' 
        },
        loanInclude,
      ],
      order: [['completedAt', 'DESC']],
      raw: true,
      nest: true,
    });

    return rows.map((row: Utility) => ({
      applicationId: row.loan?.externalId,
      borrower: row.loan?.borrower?.fullName || row.loan?.borrower?.externalCode,
      branch: row.loan?.branch?.name,
      loanType: row.loan?.loanType?.name,
      stage: row.stage?.name,
      actualDays: row.actualDurationDays,
      allowedDays: row.allowedKpiDays,
      breachBy: row.breachByDays,
      status: row.loan?.status,
    }));
  }
}

export default new Service(repository);
