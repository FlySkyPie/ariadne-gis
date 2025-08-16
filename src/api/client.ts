import axios from 'axios';
import AxiosMockAdapter from 'axios-mock-adapter';

import type { ISite } from '../models/site';
import { logNetwork } from '../utilities/logger';
import { convertToObjs, db, kysely } from '../utilities/db';

export const client = axios.create({});

const mock = new AxiosMockAdapter(client);

mock.onGet("/sites").reply((request) => {
   
  const res = db.exec(
   kysely.selectFrom('sites').selectAll().compile().sql
  );
  console.log()

  const response: [number, any] = [
    200, convertToObjs<ISite>(res[0])
  ];

  logNetwork("%o, %o", request, response);
  return response;
});
