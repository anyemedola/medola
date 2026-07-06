import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { container } from '../../infrastructure/config/container';
import { TripController } from './controllers/TripController';
import { BudgetController } from './controllers/BudgetController';
import { mapTripToApiResponse } from './mappers/TripResponseMapper';
import { TripPlanRequest } from '../../application/dto/TripPlanRequest';

function asyncHandler(fn: (req: Request, res: Response) => Promise<void>) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res).catch(next);
  };
}

export function createServer() {
  const tripController = new TripController(container.planTripUseCase, container.tripRepository);
  const budgetController = new BudgetController(container.adjustBudgetUseCase);

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.post(
    '/trips',
    asyncHandler(async (req, res) => {
      const request = req.body as TripPlanRequest;
      const response = await tripController.planTrip(request);
      res.status(201).json(
        mapTripToApiResponse(response.trip, {
          flightOptions: response.flightOptions,
          stayOptions: response.stayOptions,
          warnings: response.warnings,
        }),
      );
    }),
  );

  app.get(
    '/trips/:tripId',
    asyncHandler(async (req, res) => {
      const trip = await tripController.getTrip(req.params.tripId);
      if (!trip) {
        res.status(404).json({ error: `Trip not found: ${req.params.tripId}` });
        return;
      }
      res.json(mapTripToApiResponse(trip));
    }),
  );

  app.patch(
    '/trips/:tripId/budget',
    asyncHandler(async (req, res) => {
      const { amount, currency } = req.body as { amount: number; currency: string };
      const trip = await budgetController.adjustBudget(req.params.tripId, amount, currency);
      res.json(mapTripToApiResponse(trip));
    }),
  );

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(400).json({ error: err.message });
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT ? Number(process.env.PORT) : 4000;
  createServer().listen(port, () => {
    console.log(`Medola API listening on http://localhost:${port}`);
  });
}
