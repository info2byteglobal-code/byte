import { createContext, useContext } from 'react';
import fallbackData from '../data/fallbackData.js';

// All website content is bundled locally. No API or database is required.
export const SiteDataContext = createContext({
  data: fallbackData,
  source: 'static',
  loading: false,
});

export const useSiteData = () => useContext(SiteDataContext).data;

export const useSiteStatus = () => ({
  source: 'static',
  loading: false,
});

export const getServiceRoute = (slug) =>
  slug === 'artificial-intelligence' ? '/artificial-intelligence' : `/service/${slug}`;

export const toTel = (phone) => `tel:${String(phone).replace(/[^\d+]/g, '')}`;
