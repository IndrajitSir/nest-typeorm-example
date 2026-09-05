import { Injectable, NestMiddleware } from "@nestjs/common";

import { NextFunction, Request, Response } from "express";

type AuthenticatedRequest = Request & { user?: { id: number } };

/**
 * Demo-only authentication: reads `x-user-id` and sets `request.user`.
 *
 * Authentication is intentionally separate from authorization — the library
 * only ever reads `request.user` through the configured `IdentityExtractor`.
 * Replace this with a real JWT / session guard in production.
 */
@Injectable()
export class MockAuthMiddleware implements NestMiddleware {
  use(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
    const raw = req.headers["x-user-id"];

    const id = raw === undefined ? 101 : Number(raw);

    req.user = { id };

    next();
  }
}
