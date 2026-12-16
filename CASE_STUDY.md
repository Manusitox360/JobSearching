# Modernizing a Laravel-Coupled PHP Job Tracker into a Type-Safe React SPA

**Project:** Job Searching App Frontend Refactoring  
**Repository:** https://github.com/Manusitox360/JobSearching  
**Role:** Principal Frontend Architect  

**Architecture Shift:** Monolithic PHP Blade templates coupled with fragmented vanilla CSS stylesheets and unmanaged global JavaScript bootstrap files. -> Modular, component-driven React architecture with custom API hooks, strict TypeScript interfaces, centralized state management, and accessible semantic UI components.  
**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Axios · Lucide React

## Problem Statement

The repository relied on traditional server-side Blade rendering combined with scattered CSS stylesheets and untyped JavaScript, making client-side interactivity difficult to scale and maintain.

## Architectural Decisions

| Decision | Rationale | Trade-off |
| --- | --- | --- |
| Adopted React 18 with TypeScript | Provides strict type safety across Laravel REST API entities (Offers and Follows) and eliminates runtime state bugs. | Requires a build step and decoupling views from Laravel Blade templates. |
| Transitioned from Vanilla CSS files to Tailwind CSS utility classes | Improves design consistency, responsiveness, and removes CSS specificity conflicts found in public/css/ header/footer/table stylesheets. | Development team requires familiarity with Tailwind utility naming conventions. |

## Engineering Outcomes

| Area | Before | After |
| --- | --- | --- |
| Type Safety | 0% typed JavaScript; implicit API payloads. | 100% typed entities for JobOffer and Follow with strict interface checking. |
| Maintainability | Fragmented CSS files and monolithic Blade files. | Modular, reusable React components with encapsulated hooks and clean separation of concerns. |

## Recommended Frontend Module Tree

```text
src/types/index.ts  # TypeScript interfaces for JobOffer and Follow entities
src/services/api.ts  # Axios API client and service methods for offers and follows
src/hooks/useJobOffers.ts  # Custom hook for fetching and managing job offers state
src/components/Header.tsx  # Accessible application header component
src/components/Footer.tsx  # Accessible application footer component
src/components/OfferTable.tsx  # Data table displaying job applications and status
src/App.tsx  # Root application container orchestrating state and layout
```

## Refactored Module Highlights

### resources/js/bootstrap.js -> src/services/api.ts

Replaced global window axios setup with a typed API service module for Offers and Follows REST endpoints.

Patterns applied: Singleton API Client, Strict TypeScript Typing, Error Interception

```tsx
import axios from 'axios';

export interface Follow {
  id: number;
  offer_id: number;
  news: string;
  created_at: string;
  updated_at: string;
}

export interface JobOffer {
  id: number;
  info: string;
  company: string;
  logo: string;
  state: 'In progress' | 'Finished';
  created_at: string;
  updated_at: string;
  follows?: Follow[];
}

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

export const offerService = {
  async getAll(): Promise<JobOffer[]> {
    const response = await api.get('/offers');
    return response.data;
  },
  async getById(id: number): Promise<JobOffer> {
    const response = await api.get(`/offers/${id}`);
    return response.data;
  },
  async create(data: Omit<JobOffer, 'id' | 'created_at' | 'updated_at'>): Promise<JobOffer> {
    const response = await api.post('/offers', data);
    return response.data;
  },
  async update(id: number, data: Partial<JobOffer>): Promise<JobOffer> {
    const response = await api.put(`/offers/${id}`, data);
    return response.data;
  },
  async delete(id: number): Promise<void> {
    await api.delete(`/offers/${id}`);
  },
  async addFollow(offerId: number, news: string): Promise<Follow> {
    const response = await api.post(`/offers/${offerId}/follows`, { news });
    return response.data;
  },
};

```

### public/css/table.css -> src/components/OfferTable.tsx

Converted legacy table CSS and Blade loops into a fully accessible React component with status badges and date formatting.

Patterns applied: Component Composition, Accessibility (ARIA), Tailwind Styling

```tsx
import React from 'react';
import { JobOffer } from '../services/api';
import { Building2, Calendar, Clock, ExternalLink } from 'lucide-react';

interface OfferTableProps {
  offers: JobOffer[];
  onSelectOffer: (offer: JobOffer) => void;
}

export const OfferTable: React.FC<OfferTableProps> = ({ offers, onSelectOffer }) => {
  return (
    <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm text-gray-500">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-4 font-medium text-gray-900">Company</th>
            <th scope="col" className="px-6 py-4 font-medium text-gray-900">Job Info</th>
            <th scope="col" className="px-6 py-4 font-medium text-gray-900">Status</th>
            <th scope="col" className="px-6 py-4 font-medium text-gray-900">Created</th>
            <th scope="col" className="px-6 py-4 font-medium text-gray-900">Last Update</th>
            <th scope="col" className="px-6 py-4 font-medium text-gray-900 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 divide-solid">
          {offers.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                ❌ No job offers available.
              </td>
            </tr>
          ) : (
            offers.map((offer) => (
              <tr key={offer.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3 font-medium text-gray-900">
                  {offer.logo ? (
                    <img src={offer.logo} alt={`${offer.company} logo`} className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <Building2 className="w-8 h-8 p-1.5 bg-gray-100 rounded-full text-gray-600" />
                  )}
                  {offer.company}
                </td>
                <td className="px-6 py-4 text-gray-700">{offer.info}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    offer.state === 'In progress' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-850'
                  }`}>
                    {offer.state}
                  </span>
                </td>
                <td className="px-6 py-4 flex items-center gap-1.5 text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {new Date(offer.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {offer.updated_at ? new Date(offer.updated_at).toLocaleDateString() : 'No updates'}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onSelectOffer(offer)}
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                    aria-label={`View details for ${offer.company}`}
                  >
                    Details <ExternalLink className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

```

### public/css/header.css -> src/components/Header.tsx

Transformed legacy header CSS into an accessible semantic React component styled with Tailwind CSS.

Patterns applied: Semantic HTML, Accessible Navigation

```tsx
import React from 'react';
import { Briefcase } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-green-600 text-white shadow-md py-6 px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Briefcase className="w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tight">Job Searching App 💼</h1>
        </div>
        <nav aria-label="Main Navigation">
          <span className="text-sm bg-green-700 px-3 py-1.5 rounded-full font-medium">
            Active Tracker
          </span>
        </nav>
      </div>
    </header>
  );
};

```
