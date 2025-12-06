// import JwtService from '../services/jwt';
// import UserService from '../modules/user/service';
import { ModuleActionsList } from '../types/module';
import { Forbidden, Unauthorized } from '../utils/errors';
import { UserRole } from '../constants/enum';

export default {
  checkToken: (req, _res, next) => {
    const token = req.headers.authorization;
    if (token) {
      req.token = token.replace('Bearer ', '');
      next();
    } else {
      next(new Unauthorized('Token not provided'));
    }
  },
  // authentication: async (req, _res, next) => {
  //   try {
  //     const { token } = req;
  //     const payload = await JwtService.verifyToken(token);
  //     const user = await UserService.getOne({
  //       id: payload.userId 
  //     },[
  //       {
  //         model: Vendor,
  //         as: 'vendor',
  //         include: [
  //           {
  //             model: ServiceTypes,
  //             as: 'service_types',
  //           },
  //           {
  //             model: Social,
  //             as: 'socials',
  //           },
  //           {
  //             model: Drive,
  //             as: 'drive',
  //           },
  //           {
  //             model: Address,
  //             as: 'address',
  //           }
  //         ]
  //       },
  //       {
  //         model: Event_planner,
  //         as: 'event_planner',
  //         include: [
  //           {
  //             model: Address,
  //             as: 'address',
  //           }
  //         ]
  //       },
  //       {
  //         model: Vendor_employee,
  //         as: 'vendor_employee',
  //       }
  //     ]);
  //     if (user) {
  //       req.user = user.dataValues;
  //       next();
  //     }
  //   } catch (error) {
  //     next(error);
  //   }
  // },

  processAdminAuthentication: async (req, _res, next) => {
    try {
      if (req.user.role !== UserRole.ADMIN) {
        next(new Forbidden('You are not a ADMIN'));
      } else next();
    } catch (error) {
      next(error);
    }
  },

  processSuperAdminAuthentication: async (req, _res) => {
    if (req.user.role !== UserRole.SUPER_ADMIN) {
      throw new Forbidden('You are not a SUPPER_ADMIN');
    }
  },

  vendorAuthentication: async (req, _res) => {
    if (req.user.type !== 'vendor') {
      throw new Forbidden('You are not a vendor');
    }
  },

  eventPlannerAuthentication: async (req, _res) => {
    if (req.user.type !== 'planner') {
      throw new Forbidden('You are not an event planner');
    }
  },
  
  processPagination: async (req, _res) => {
    const page = req.query.page || 1;
    const limit = req.query.limit || 50;

    req.pagination = {
      offset: (+page - 1) * +limit,
      limit: +limit
    };
    
    delete req.query.page;
    delete req.query.limit;

  }
} satisfies ModuleActionsList;
