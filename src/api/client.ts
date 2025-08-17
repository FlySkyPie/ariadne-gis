import axios from 'axios';
import AxiosMockAdapter from 'axios-mock-adapter';
import { match, pathToRegexp } from 'path-to-regexp';

import type { ISite } from '../models/site';
import { logNetwork } from '../utilities/logger';
import { convertToObjs, db, kysely } from '../utilities/db';

export const client = axios.create({});

const mock = new AxiosMockAdapter(client);

mock.onGet("/sites").reply((request) => {

  const res = db.exec(
    kysely.selectFrom('sites').selectAll().compile().sql
  );

  const response: [number, any] = [
    200, convertToObjs<ISite>(res[0])
  ];

  logNetwork("%o, %o", request, response);
  return response;
});


const { regexp } = pathToRegexp("/sites/:siteId");
mock.onGet(regexp).reply((request) => {
  const fn = match("/sites/:siteId");
  const _match = fn(request.url ?? "");

  if (!_match) {
    const response: [number] = [404,];
    logNetwork("%o, %o", request, _match, response);
    return response;
  }

  const query = kysely.selectFrom('sites')
    .selectAll()
    .where('id', '=', _match.params.siteId as any)
    .compile();

  const stmt = db.prepare(query.sql);
  stmt.bind(query.parameters as any);

  stmt.step()
  const row = stmt.getAsObject();
  stmt.free();

  const response: [number, any] = [200, row];

  logNetwork("%o, %o", request, _match, response);
  return response;
});
