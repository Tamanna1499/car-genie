import { Injectable } from '@angular/core';

import dataset from '../../data/cars_dataset.json';
import { Car, CarsDataset, DatasetMetadata, Persona, Review } from './dataset.types';

@Injectable({
  providedIn: 'root',
})
export class DatasetService {
  private readonly dataset = dataset as CarsDataset;

  getMetadata(): DatasetMetadata {
    return this.dataset.metadata;
  }

  getCars(): readonly Car[] {
    return this.dataset.cars;
  }

  getReviews(): readonly Review[] {
    return this.dataset.reviews;
  }

  getPersonas(): readonly Persona[] {
    return this.dataset.personas;
  }
}
