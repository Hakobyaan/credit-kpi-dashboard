// // src/socket/socketAuth.middleware.ts
// import JwtService from '../services/jwt';
// import { Socket } from 'socket.io';
// import { Unauthorized } from '../utils/errors';
// import { UserType } from '../constants/enum';
// import logger from '../utils/logger';

// type SocketMiddlewareNext = (err?: Error) => void;

// export const socketAuthMiddleware = async (socket: Socket, next: SocketMiddlewareNext) => {
//   try {
//     const tokenRaw =
//       socket.handshake.auth?.token ||
//       socket.handshake.query?.token ||
//       socket.handshake.headers?.authorization;

//     if (!tokenRaw) {
//       next(new Unauthorized('Authentication token not provided'));
//       return socket.disconnect();
//     }

//     const token = tokenRaw.replace('Bearer ', '');
//     const payload = await JwtService.verifyToken(token);

//     const user = await UserService.getOne(
//       {
//         id: payload.userId 
//       },
   
//     );

//     if (!user) {
//       next(new Unauthorized('User not found'));
//       return socket.disconnect();
//     }

//     // if (user.dataValues.type !== UserType.PLANNER) {
//     if (![UserType.PLANNER, UserType.VENDOR].includes(user.dataValues.type)) {
//       logger.info(`User connected: ${user.dataValues.id} -${user.dataValues.fullName}- -> ${socket.id}`);
//       logger.error(`ERROR ${JSON.stringify(user.dataValues)} `);
//       next(new Unauthorized('Only planner users are allowed'));
//       return socket.disconnect();
//     }

//     socket.data.user = user.dataValues;
//     next();
//   } catch (_err) {
//     next(new Unauthorized('Unauthorized'));
//     return socket.disconnect();
//   }
// };
