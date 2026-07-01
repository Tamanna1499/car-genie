import { TestBed } from '@angular/core/testing';

import { DatasetService } from './dataset.service';

describe('DatasetService', () => {
  let service: DatasetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatasetService);
  });

  it('should expose dataset metadata', () => {
    expect(service.getMetadata().total_cars).toBe(139);
    expect(service.getMetadata().total_reviews).toBe(193);
  });

  it('should expose cars, reviews, and personas', () => {
    expect(service.getCars().length).toBe(service.getMetadata().total_cars);
    expect(service.getReviews().length).toBe(service.getMetadata().total_reviews);
    expect(service.getPersonas().length).toBe(service.getMetadata().total_personas);
  });
});
