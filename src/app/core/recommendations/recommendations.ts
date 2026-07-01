import { Component } from '@angular/core';

interface Recommendation {
  match: number;
  name: string;
  price: string;
  tag: string;
  reasons: string[];
}

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.css',
})
export class RecommendationsComponent {
  protected readonly heroRecommendation: Recommendation = {
    match: 94,
    name: 'Hyundai Creta SX Tech',
    price: '₹16.2L estimated',
    tag: 'Best overall fit',
    reasons: [
      'Comfortable for city and family use',
      'Strong safety and feature balance',
      'Easy ownership with wide service reach',
    ],
  };

  protected readonly alternatives: Recommendation[] = [
    {
      match: 89,
      name: 'Honda Elevate ZX',
      price: '₹15.5L estimated',
      tag: 'Practical alternative',
      reasons: [
        'Spacious cabin',
        'Reliable ownership',
        'Good highway manners',
      ],
    },
    {
      match: 86,
      name: 'Maruti Grand Vitara Zeta',
      price: '₹14.9L estimated',
      tag: 'Value alternative',
      reasons: [
        'Efficient daily running',
        'Easy maintenance',
        'Balanced SUV package',
      ],
    },
  ];
}
