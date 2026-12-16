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
