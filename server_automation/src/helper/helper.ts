import moment from "moment";
import { Utility } from "../types/request";

export function generateMultipleTimeBlocks(timeRanges: string[], durationMs: number = 15 * 60 * 1000, stepMinutes: number = 15): Utility[] {
  const result: Utility[] = [];

  for (let i = 0; i < timeRanges.length; i += 2) {
    const start = moment(timeRanges[i], 'HH:mm:ss');
    const end = moment(timeRanges[i + 1], 'HH:mm:ss');
    const current = start.clone();

    // eslint-disable-next-line no-constant-condition
    while (true) {
      const blockStart = current.clone();
      const blockEnd = blockStart.clone().add(durationMs, 'milliseconds');

      if (blockEnd.isAfter(end)) break;

      result.push([blockStart.format('HH:mm:ss'), blockEnd.format('HH:mm:ss')]);
      current.add(stepMinutes, 'minutes');
    }
  }

  return result;
}
export function filterTimeBlocksSmart(
  blocks: Utility[],          // [["09:00:00", "10:00:00"], ...]
  booked: string[],           // ["10:30:00", "12:00:00"]
  durationMs: number          // e.g. 3600000
): Utility[] {
  const bookedMoments = booked.map(time => moment(time, "HH:mm:ss"));

  return blocks.filter(([startStr, endStr]) => {
    const blockStart = moment(startStr, "HH:mm:ss");
    const blockEnd = moment(endStr, "HH:mm:ss");

    return bookedMoments.every(bookedTime => {
      const bookedEnd = bookedTime.clone().add(durationMs, 'milliseconds');
      return bookedEnd.isSameOrBefore(blockStart) || bookedTime.isSameOrAfter(blockEnd);
    });
  });
}

export function filterTimeBlocks(blocks: Utility[], removeStarts: string[]): Utility[] {
  const startCounts: Record<string, number> = {};

  for (const time of removeStarts) {
    startCounts[time] = (startCounts[time] || 0) + 1;
  }

  return blocks.filter(([start]) => {
    if (startCounts[start] && startCounts[start] > 0) {
      startCounts[start]--;
      return false;
    }
    return true;
  });
}

export function sortAndDeduplicateTimeBlocks(blocks: Utility[]): Utility[] {
  const seen = new Set<string>();

  const deduplicated = blocks.filter(([start, end]) => {
    const key = `${start}-${end}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const sorted = deduplicated.sort(([aStart], [bStart]) => 
    aStart.localeCompare(bStart)
  );

  return sorted;
}

export function getWeekdaysFromRanges(ranges: string[]): string[] {
  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const weekdaySet = new Set<string>();

  for (const range of ranges) {
    const [startDay, endDay] = range.split(",").map(day => day.trim());

    const startIndex = weekdays.indexOf(startDay);
    const endIndex = weekdays.indexOf(endDay);

    if (startIndex === -1 || endIndex === -1) {
      throw new Error(`Invalid weekday in range: "${range}"`);
    }

    if (startIndex <= endIndex) {
      for (let i = startIndex; i <= endIndex; i++) {
        weekdaySet.add(weekdays[i]);
      }
    } else {
      for (let i = startIndex; i < weekdays.length; i++) {
        weekdaySet.add(weekdays[i]);
      }
      for (let i = 0; i <= endIndex; i++) {
        weekdaySet.add(weekdays[i]);
      }
    }
  }

  return weekdays.filter(day => weekdaySet.has(day));
}

export const groupByDate = (dates: string[]) => 
  dates.reduce((acc, date) => {
    const dateOnly = date.toString().split("T")[0];

    if (!acc[dateOnly]) {
      acc[dateOnly] = [];
    }

    acc[dateOnly].push(date);
    return acc;
  }, {} as Record<string, string[]>)
;

export const splitRow = (row: string, by: string = ',') => row.split(by);


// export const groupByLocation = (items: Utility[]): Utility => {
//   const map = new Map<string, { location: Location; services: Map<string, Utility>; vendor_employees: Map<string, Utility> }>();

//   for (const item of items) {
//     const locId = item.dataValues.location.dataValues.id;
//     if (!map.has(locId)) {
//       map.set(locId, {
//         location: item.dataValues.location,
//         services: new Map(),
//         vendor_employees: new Map(),
//       });
//     }

//     const entry = map.get(locId)!;

//     const services = Array.isArray(item.dataValues.vendor_services) ? item.dataValues.vendor_services : [];
//     for (const service of services) {
//       if (service?.dataValues.id) {
//         const vendor_employee = {
//           ...item.dataValues,
//         };
//         delete vendor_employee.location;
//         delete vendor_employee.vendor_services;
//         delete vendor_employee.vendor_service;

//         entry.vendor_employees.set(vendor_employee.id, vendor_employee);

//         if (!entry.services.has(service.dataValues.id)) {
//           entry.services.set(service.dataValues.id, {
//             ...service.dataValues,
//             service_specifications: service.dataValues.service_specifications.sort((a: Utility, b: Utility) => a.dataValues.price -b.dataValues.price),
//             vendor_employees: [],
//           });
//         }

//         const serviceEntry = entry.services.get(service.dataValues.id)!;
//         serviceEntry.vendor_employees.push(vendor_employee);
//       }
//     }
//   }

//   return Array.from(map.values()).map(group => {
//     const row: Utility = group.location;
//     return {
//       location: {
//         ...row.dataValues,
//         services: Array.from(group.services.values()),
//       } as Utility,
//     };
//   });
// };

export const groupByLocation = (items: Utility[]): Utility => {
  const map = new Map<string, {
    location: Location;
    services: Map<string, Utility>;
    vendor_employees: Map<string, Utility>;
  }>();

  for (const item of items) {
    const locationData = item?.dataValues?.location?.dataValues;
    if (!locationData?.id) continue;

    const locId = String(locationData.id);

    if (!map.has(locId)) {
      map.set(locId, {
        location: item.dataValues.location,
        services: new Map(),
        vendor_employees: new Map(),
      });
    }

    const entry = map.get(locId)!;
    const services = Array.isArray(item?.dataValues?.vendor_services) ? item.dataValues.vendor_services : [];

    for (const service of services) {
      const serviceId = service?.dataValues?.id;
      if (!serviceId) continue;

      const vendor_employee = {
        ...item.dataValues 
      };
      delete vendor_employee.location;
      delete vendor_employee.vendor_services;
      delete vendor_employee.vendor_service;

      entry.vendor_employees.set(vendor_employee.id, vendor_employee);

      if (!entry.services.has(serviceId)) {
        const sortedSpecs = Array.isArray(service?.dataValues?.service_specifications)
          ? [...service.dataValues.service_specifications].sort(
            (a: Utility, b: Utility) =>
              (a?.dataValues?.price ?? 0) - (b?.dataValues?.price ?? 0)
          )
          : [];

        entry.services.set(serviceId, {
          ...service.dataValues,
          service_specifications: sortedSpecs,
          vendor_employees: [],
        });
      }

      const serviceEntry = entry.services.get(serviceId)!;
      serviceEntry.vendor_employees.push(vendor_employee);
    }
  }

  return Array.from(map.values()).map(group => {
    const row: Utility = group.location;
    return {
      location: {
        ...row.dataValues,
        services: Array.from(group.services.values()),
      } as Utility,
    };
  });
  
};
export function filterTimeBlocksWithOverlap(
  blocks: [string, string][],
  bookedRanges: [string, string][]
): [string, string][] {
  return blocks.filter(([blockStartStr, blockEndStr]) => {
    const blockStart = moment(blockStartStr, 'HH:mm:ss');
    const blockEnd = moment(blockEndStr, 'HH:mm:ss');

    for (const [bookedStartStr, bookedEndStr] of bookedRanges) {
      const bookedStart = moment(bookedStartStr, 'HH:mm:ss');
      const bookedEnd = moment(bookedEndStr, 'HH:mm:ss');

      const overlaps = blockStart.isBefore(bookedEnd) && blockEnd.isAfter(bookedStart);
      if (overlaps) return false;
    }

    return true;
  });
}