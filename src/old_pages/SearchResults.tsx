"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { formatPrice } from '../constants';
import { calculateDistance, extractCityName, getExpandedLocationKeywords, isLocationMatch, isAllLocationsValue } from '../utils';
import LocationAutocomplete from '@/components/LocationAutocomplete';
import { getListingUrl } from '@/lib/listingSlug';

const CATEGORY_SYNONYMS: Record<string, string[]> = {
  'Vehicles': ['vehicle', 'vehicles', 'car', 'cars', 'truck', 'trucks', 'suv', 'suvs', 'motorcycle', 'motorcycles', 'auto', 'automotive', 'boat', 'boats', 'rv', 'rvs', 'van', 'vans', 'atv', 'atvs', 'classic car', 'classic cars', 'heavy equipment', 'trailers', 'trailer', 'auto parts', 'motor', 'motors', 'wheel', 'wheels', 'drive'],
  'Real Estate': ['real estate', 'estate', 'property', 'properties', 'house', 'houses', 'condo', 'condos', 'apartment', 'apartments', 'rent', 'rentals', 'rental', 'housing', 'land', 'basement', 'basements', 'room', 'rooms', 'office', 'commercial', 'storefront', 'storage', 'flat', 'flats', 'studio', 'accommodation', 'lease'],
  'Jobs': ['job', 'jobs', 'work', 'career', 'careers', 'employment', 'hiring', 'recruitment', 'staff', 'position', 'positions', 'internship', 'internships', 'cash job', 'gig', 'gigs', 'part-time', 'full-time', 'vacancy', 'vacancies', 'hire', 'resume'],
  'Local Services': ['service', 'services', 'handyman', 'trades', 'contractor', 'plumber', 'plumbing', 'electrician', 'electrical', 'mover', 'movers', 'moving', 'cleaner', 'cleaning', 'painter', 'painting', 'renovation', 'repair', 'pest control', 'roofing', 'tutor', 'lessons', 'helper', 'hauling', 'plumb', 'electric'],
  'Buy & Sell': ['buy', 'sell', 'sale', 'item', 'items', 'furniture', 'tools', 'appliances', 'decor', 'musical', 'sports', 'collectibles', 'antique', 'antiques', 'tickets', 'garage sale', 'yard sale', 'free stuff', 'deals', 'closet', 'thrift'],
  'Business & Industrial': ['business', 'industrial', 'machinery', 'equipment', 'wholesale', 'liquidation', 'supplies', 'manufacturing', 'warehouse', 'factory', 'commercial supply'],
  'Community': ['community', 'events', 'event', 'volunteer', 'volunteers', 'news', 'lost & found', 'lost and found', 'artists', 'musicians', 'partners', 'club', 'clubs', 'group', 'groups', 'meetup'],
  'Pets': ['pet', 'pets', 'dog', 'dogs', 'puppy', 'puppies', 'cat', 'cats', 'kitten', 'kittens', 'fish', 'bird', 'birds', 'adoption', 'accessories', 'veterinary', 'vet', 'animal', 'animals', 'food'],
  'Home & Garden': ['home', 'garden', 'furniture', 'decor', 'kitchen', 'lighting', 'renovation', 'yard', 'patio', 'plants', 'plant', 'lawn', 'mower', 'sofa', 'chair', 'table', 'bed', 'mattress'],
  'Electronics & Computers': ['electronic', 'electronics', 'computer', 'computers', 'tech', 'device', 'devices', 'laptop', 'laptops', 'phone', 'phones', 'smartphone', 'smartphones', 'tv', 'tvs', 'television', 'audio', 'console', 'consoles', 'ps5', 'playstation', 'xbox', 'nintendo', 'switch', 'camera', 'cameras', 'networking', 'gadget', 'gadgets', 'pc', 'monitor', 'screen', 'screens', 'ipad', 'tablet', 'tablets', 'iphone', 'android'],
  'Fashion & Beauty': ['fashion', 'clothing', 'clothes', 'beauty', 'makeup', 'apparel', 'shoes', 'footwear', 'jewelry', 'bag', 'bags', 'wallet', 'wallets', 'watch', 'watches', 'skincare', 'fragrance', 'perfume', 'salon', 'barber', 'shirt', 'pants', 'dress', 'cosmetics', 'nails'],
  'Events & Entertainment': ['event', 'events', 'entertainment', 'concert', 'concerts', 'ticket', 'tickets', 'party', 'wedding', 'dj', 'catering', 'show', 'shows', 'festival', 'gigs', 'performance']
};

const getSynonymCategoryKey = (rootCategory: string): string => {
  if (rootCategory === 'Cars') return 'Vehicles';
  if (rootCategory === 'Electronics') return 'Electronics & Computers';
  return rootCategory;
};

const ITEMS_PER_PAGE = 10;

const SearchResults: React.FC = () => {
  const [sliderMaxPrice, setSliderMaxPrice] = useState(100000);
  const [absoluteMaxPrice, setAbsoluteMaxPrice] = useState(100000);
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const location = { pathname, search: searchParams ? "?" + searchParams.toString() : "", state: null };
  const queryParams = new URLSearchParams(location.search);
  const initialQ = queryParams.get('q') || '';
  const initialCat = queryParams.get('cat') || queryParams.get('category') || null;
  const initialSub = queryParams.get('sub') || null;
  const initialSubSub = queryParams.get('subsub') || null;
  const initialLoc = queryParams.get('loc') || queryParams.get('location') || queryParams.get('city') || '';

  // Filter States
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCat);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(initialSub);
  const [selectedSubSubCategory, setSelectedSubSubCategory] = useState<string | null>(initialSubSub);
  const [locationSearch, setLocationSearch] = useState(initialLoc);
  const [locationFilterActive, setLocationFilterActive] = useState(!!initialLoc);
  const [distance, setDistance] = useState('Within 50 miles');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOption, setSortOption] = useState('Most Recent');
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  // Sub-master Category States
  const [makes, setMakes] = useState<any[]>([]);
  const [models, setModels] = useState<any[]>([]);
  const [selectedMakeId, setSelectedMakeId] = useState('');
  const [selectedModelId, setSelectedModelId] = useState('');

  // Location suggestions
  const [locationSuggestions, setLocationSuggestions] = useState<any[]>([]);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Update states if URL changes
  useEffect(() => {
    setSearchQuery(queryParams.get('q') || '');
    setSelectedCategory(queryParams.get('cat') || queryParams.get('category') || null);
    setSelectedSubCategory(queryParams.get('sub') || null);
    setSelectedSubSubCategory(queryParams.get('subsub') || null);
    const loc = queryParams.get('loc') || queryParams.get('location') || queryParams.get('city') || '';
    setLocationSearch(isAllLocationsValue(loc) ? '' : loc);
    setLocationFilterActive(!isAllLocationsValue(loc));
    setCurrentPage(1);
  }, [location.search]);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    setIsLoading(true);
    // Only filter by location when the user explicitly selected a city;
    // when no city is selected, fetch matching ads across ALL cities.
    const activeLoc = locationSearch.trim();
    const endpoint = activeLoc && !isAllLocationsValue(activeLoc)
      ? `/api/listings/read?location=${encodeURIComponent(activeLoc)}`
      : '/api/listings/read';
    fetch(endpoint, { signal: controller.signal, cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (!isActive) return;
        const items = Array.isArray(data) ? data : [];
        setListings(items);
        const highestPrice = items.reduce((max: number, item: any) => Math.max(max, Number(item.price) || 0), 0);
        const calcMax = highestPrice > 0 ? highestPrice + 10000 : 100000;
        setAbsoluteMaxPrice(calcMax);
        setSliderMaxPrice(calcMax);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') console.error(err);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    // Fetch options for dropdowns
    fetch('/api/options/read', { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        if (!isActive) return;
        if (data && data.success && Array.isArray(data.data)) {
          setMakes(data.data.filter((opt: any) => opt.option_type === 'car_make'));
          setModels(data.data.filter((opt: any) => opt.option_type === 'car_model'));
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') console.error(err);
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [locationSearch]);

  // Normalize category aliases: DB has both 'Cars' and 'Vehicles' for the same category
  const CATEGORY_ALIASES: Record<string, string[]> = {
    'Vehicles': ['Vehicles', 'Cars'],
    'Cars': ['Vehicles', 'Cars'],
    'Electronics & Computers': ['Electronics', 'Electronics & Computers'],
    'Electronics': ['Electronics', 'Electronics & Computers'],
    'Home & Garden': ['Home & Garden'],
    'Real Estate': ['Real Estate'],
    'Jobs': ['Jobs'],
  };

  const handleSelectLocation = (place: any) => {
    const cleanAddr = place.fullAddress || (place.address?.city ? `${place.address.city}, ${place.address.state || ''}` : place.display_name?.split(',')[0] || '');
    
    setLocationSearch(cleanAddr);
    setLocationFilterActive(!!cleanAddr && !isAllLocationsValue(cleanAddr));
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams ? searchParams.toString() : '');
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    }
    params.delete('location');
    params.delete('city');
    if (cleanAddr && !isAllLocationsValue(cleanAddr)) {
      params.set('loc', cleanAddr);
      localStorage.setItem("user_location", cleanAddr);
      if (place.lat && place.lon) {
        localStorage.setItem("user_lat", place.lat);
        localStorage.setItem("user_lon", place.lon);
      }
      window.dispatchEvent(new Event("location_updated"));
    } else {
      params.delete('loc');
    }
    const qs = params.toString();
    router.replace(qs ? `/search?${qs}` : '/search');
  };

  const handleClearCityFilter = () => {
    setLocationSearch('');
    setLocationFilterActive(false);
    setCurrentPage(1);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user_location');
      window.dispatchEvent(new Event('search_location_cleared'));
    }
    const params = new URLSearchParams(searchParams ? searchParams.toString() : '');
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    } else {
      params.delete('q');
    }
    params.delete('loc');
    params.delete('location');
    params.delete('city');
    const qs = params.toString();
    router.replace(qs ? `/search?${qs}` : '/search');
  };

  const getSearchRelevanceScore = (item: any, query: string): number => {
    const trimmed = (query || '').trim();
    if (!trimmed) return 0;
    
    const terms = trimmed.toLowerCase().split(/\s+/).filter(t => t.length > 0);
    if (terms.length === 0) return 0;
    
    let score = 0;
    const titleLower = (item.title || '').toLowerCase();
    const descLower = (item.description || '').toLowerCase();
    const catLower = (item.category || '').toLowerCase();
    const locLower = (item.location || '').toLowerCase();
    const rootCat = item.category ? item.category.split(' > ')[0].trim() : '';
    const synonymKey = getSynonymCategoryKey(rootCat);
    const synonyms = CATEGORY_SYNONYMS[synonymKey] || [];
    
    terms.forEach(term => {
      // 1. Title Exact / Word / Substring matches
      if (titleLower === term) {
        score += 20; // Exact match on title
      } else if (titleLower.includes(` ${term} `) || titleLower.startsWith(`${term} `) || titleLower.endsWith(` ${term}`)) {
        score += 15; // Whole word match in title
      } else if (titleLower.includes(term)) {
        score += 8;  // Substring match in title
      }
      
      // 2. Category match
      if (catLower.includes(term)) {
        score += 10;
      }
      
      // 3. Synonym matches
      const isSynonym = synonyms.some(syn => syn === term || (term.length > 3 && syn.includes(term)) || (syn.length > 3 && term.includes(syn)));
      if (isSynonym) {
        score += 8;
      }
      
      // 4. Description match
      if (descLower.includes(` ${term} `) || descLower.startsWith(`${term} `) || descLower.endsWith(` ${term}`)) {
        score += 4;
      } else if (descLower.includes(term)) {
        score += 2;
      }

      // 5. Location match (supports queries like "Samsung Toronto")
      if (locLower.includes(term)) {
        score += 3;
      }
    });
    
    return score;
  };

  const trimmedSearchQuery = searchQuery.trim();
  const filteredListings = listings.map(item => {
    const relevanceScore = trimmedSearchQuery ? getSearchRelevanceScore(item, trimmedSearchQuery) : 0;
    return { ...item, relevanceScore };
  }).filter(item => {
    // If a text search query was entered, only keep items that have a relevance score > 0
    if (trimmedSearchQuery && item.relevanceScore === 0) return false;
    
    // category filter — support aliases so 'Vehicles' also matches 'Cars'
    if (selectedCategory) {
      const aliases = CATEGORY_ALIASES[selectedCategory] || [selectedCategory];
      const match = aliases.some(alias => {
        if (selectedSubCategory) {
          if (selectedSubSubCategory) {
            return item.category === `${alias} > ${selectedSubCategory} > ${selectedSubSubCategory}`;
          }
          return item.category === `${alias} > ${selectedSubCategory}` || item.category.startsWith(`${alias} > ${selectedSubCategory} >`);
        }
        return item.category === alias || item.category.startsWith(alias + ' > ');
      });
      if (!match) return false;
    }
    
    // location filter — only filter when a city is explicitly selected; show all cities when blank
    const activeLoc = locationSearch.trim();
    if (distance !== 'Nationwide' && activeLoc && !isAllLocationsValue(activeLoc)) {
      const match = isLocationMatch(item.location, activeLoc);
      if (!match) return false;
    }
    
    // minPrice
    if (minPrice && Number(item.price) < Number(minPrice)) return false;
    
    // maxPrice
    if (maxPrice && Number(item.price) > Number(maxPrice)) return false;

    // mock condition logic (since DB doesn't have it yet)
    const mockCondition = item.id % 3 === 0 ? 'Certified' : (item.id % 2 === 0 ? 'New' : 'Used');
    if (selectedConditions.length > 0 && !selectedConditions.includes(mockCondition)) return false;

    // max price slider logic
    if (sliderMaxPrice < absoluteMaxPrice && Number(item.price) > sliderMaxPrice) return false;

    return true;
  }).sort((a, b) => {
    // 1. Top Ads ALWAYS come first in the category listings!
    if (a.is_top_ad && !b.is_top_ad) return -1;
    if (!a.is_top_ad && b.is_top_ad) return 1;

    // 2. If we have a search query and the sort option is "Most Recent" (default), sort by relevance score
    if (searchQuery && sortOption === 'Most Recent') {
      if (b.relevanceScore !== a.relevanceScore) {
        return b.relevanceScore - a.relevanceScore;
      }
    }
    // 3. Fall back to standard sort options
    if (sortOption === 'Price: Low to High') return Number(a.price) - Number(b.price);
    if (sortOption === 'Price: High to Low') return Number(b.price) - Number(a.price);

    const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
    return dateB - dateA || b.id - a.id;
  });

  const totalPages = Math.max(1, Math.ceil(filteredListings.length / ITEMS_PER_PAGE));
  const paginatedListings = filteredListings.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Reset to page 1 when filters change
  const resetPage = () => setCurrentPage(1);

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {selectedCategory === 'Vehicles' && (
        <div className="w-full mb-8 sm:mb-10">
          <div className="w-full bg-slate-900 relative flex flex-col items-center justify-center pt-14 sm:pt-20 pb-20 sm:pb-28 overflow-hidden">
            <div className="absolute inset-0 opacity-40 z-0">
              <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1280&q=70" alt="Find cars for sale on HitAds.ca" loading="lazy" className="w-full h-full object-cover" />
            </div>
            
            <div className="relative z-10 text-center text-white px-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-2 sm:mb-3 drop-shadow-lg">Find Cars for Sale</h1>
              <p className="text-sm sm:text-lg md:text-xl font-medium drop-shadow-md">Search thousands of ads on the local motors marketplace</p>
            </div>
          </div>

          {/* Overlapping Filter Card (in normal flow so it never clips or overlaps listings on mobile/laptop) */}
          <div className="relative -mt-12 sm:-mt-16 w-full max-w-5xl mx-auto z-20 px-4">
            <div className="bg-white rounded-xl shadow-2xl p-4 sm:p-6 border border-slate-100">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-black text-slate-400 mb-2">Make</label>
                  <select 
                    value={selectedMakeId}
                    onChange={(e) => { setSelectedMakeId(e.target.value); setSelectedModelId(''); }}
                    className="w-full border-slate-200 rounded-lg text-sm bg-slate-50 py-2.5 px-3 focus:ring-primary focus:border-primary font-bold text-slate-700"
                  >
                    <option value="">Select make</option>
                    {makes.map(make => (
                      <option key={make.id} value={make.id}>{make.option_value}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-black text-slate-400 mb-2">Model</label>
                  <select 
                    value={selectedModelId}
                    onChange={(e) => setSelectedModelId(e.target.value)}
                    className="w-full border-slate-200 rounded-lg text-sm bg-slate-50 py-2.5 px-3 focus:ring-primary focus:border-primary font-bold text-slate-700 disabled:opacity-50"
                    disabled={!selectedMakeId}
                  >
                    <option value="">Select model</option>
                    {models
                      .filter(model => model.parent_id === Number(selectedMakeId))
                      .map(model => (
                        <option key={model.id} value={model.id}>{model.option_value}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-black text-slate-400 mb-2">Min Price</label>
                  <select className="w-full border-slate-200 rounded-lg text-sm bg-slate-50 py-2.5 px-3 focus:ring-primary focus:border-primary font-bold text-slate-700">
                    <option>No min</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-black text-slate-400 mb-2">Max Price</label>
                  <select className="w-full border-slate-200 rounded-lg text-sm bg-slate-50 py-2.5 px-3 focus:ring-primary focus:border-primary font-bold text-slate-700">
                    <option>No max</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="md:col-span-2">
                  <label className="block text-[11px] uppercase tracking-widest font-black text-slate-400 mb-2">Location</label>
                  <LocationAutocomplete
                    value={locationSearch}
                    onChange={(val) => {
                      if (!val.trim() || isAllLocationsValue(val)) {
                        handleClearCityFilter();
                      } else {
                        setLocationSearch(val);
                        setLocationFilterActive(true);
                        setCurrentPage(1);
                      }
                    }}
                    onSelectLocation={(item) => handleSelectLocation(item)}
                    variant="filter"
                    placeholder="All Cities (Canada-Wide)"
                    syncWithLocalStorage={false}
                  />
                </div>
                <div>
                  <button className="w-full bg-[#62b914] hover:bg-[#52a10d] text-white font-bold py-3 rounded-lg transition-colors shadow-md">
                    Search Cars ({filteredListings.length.toLocaleString()})
                  </button>
                </div>
              </div>
              
              <div className="mt-4 border-t border-slate-100 pt-3">
                <button className="text-xs font-bold text-slate-500 flex items-center gap-1 hover:text-primary transition-colors">
                  More options <span className="material-icons text-sm">expand_more</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 ${selectedCategory === 'Vehicles' ? 'pt-2 pb-8' : 'py-6 sm:py-8'}`}>

      {/* Mobile Filter Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-[100] bg-white overflow-y-auto lg:hidden animate-in slide-in-from-bottom-full duration-300">
          <div className="sticky top-0 bg-white border-b border-slate-100 px-4 py-4 flex items-center justify-between shadow-sm">
            <h2 className="text-lg font-black">Filters</h2>
            <button 
              onClick={() => setShowMobileFilters(false)}
              className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
            >
              <span className="material-icons">close</span>
            </button>
          </div>
          
          <div className="p-6 space-y-8 pb-24">
            {/* Search Query */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Keyword</label>
              <div className="relative">
                <span className="material-icons absolute left-4 top-3.5 text-slate-300">search</span>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Price Range ($)</label>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20"
                />
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Location</label>
              <LocationAutocomplete
                value={locationSearch}
                onChange={(val) => {
                  if (!val.trim() || isAllLocationsValue(val)) {
                    handleClearCityFilter();
                  } else {
                    setLocationSearch(val);
                    setLocationFilterActive(true);
                    setCurrentPage(1);
                  }
                }}
                onSelectLocation={(item) => handleSelectLocation(item)}
                variant="filter"
                placeholder="All Cities (Canada-Wide)"
                syncWithLocalStorage={false}
              />
            </div>

            {/* Category-specific filters */}
            {selectedCategory === 'Vehicles' && (
              <div className="space-y-6 pt-6 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Make</label>
                  <select 
                    value={selectedMakeId}
                    onChange={(e) => { setSelectedMakeId(e.target.value); setSelectedModelId(''); }}
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">All Makes</option>
                    {makes.map(make => (
                      <option key={make.id} value={make.id}>{make.option_value}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Model</label>
                  <select 
                    value={selectedModelId}
                    onChange={(e) => setSelectedModelId(e.target.value)}
                    disabled={!selectedMakeId}
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
                  >
                    <option value="">All Models</option>
                    {models
                      .filter(model => model.parent_id === Number(selectedMakeId))
                      .map(model => (
                        <option key={model.id} value={model.id}>{model.option_value}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-100 flex gap-4">
            <button 
              onClick={() => {
                setMinPrice('');
                setMaxPrice('');
                setSearchQuery('');
                setLocationSearch('');
                setSelectedMakeId('');
                setSelectedModelId('');
              }}
              className="flex-1 py-4 text-sm font-black text-slate-400 uppercase tracking-widest"
            >
              Reset
            </button>
            <button 
              onClick={() => setShowMobileFilters(false)}
              className="flex-[2] bg-primary text-white py-4 rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/20"
            >
              Show Results
            </button>
          </div>
        </div>
      )}

      {/* Mobile Filter Toggle Bar */}
      <div className="lg:hidden flex items-center justify-between mb-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <span className="text-sm font-black text-slate-700">{filteredListings.length} Results</span>
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold"
        >
          <span className="material-icons text-sm">tune</span>
          {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <div className="flex flex-col gap-8">
        {/* Results Content */}
        <main className="w-full space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <nav className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Home / Search Results
                </nav>
                <h1 className="text-2xl font-black">
                  {filteredListings.length} Results Found
                  {searchQuery ? <span className="text-primary"> for &ldquo;{searchQuery}&rdquo;</span> : null}
                </h1>
                <p className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                  <span>
                    Showing ads in{' '}
                    <span className="text-slate-800">
                      {locationSearch.trim() && !isAllLocationsValue(locationSearch) ? locationSearch : 'All Cities (Canada-Wide)'}
                    </span>
                  </span>
                  {locationSearch.trim() && !isAllLocationsValue(locationSearch) && (
                    <button
                      type="button"
                      onClick={handleClearCityFilter}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors text-[11px] font-bold"
                    >
                      Show All Cities <span className="material-icons text-[13px]">close</span>
                    </button>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sort by:</span>
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="text-sm border-slate-200 rounded-xl focus:ring-primary focus:border-primary pr-10"
                >
                  <option value="Most Recent">Most Recent</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Inline Desktop/Tablet Search & City Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-4 border-t border-slate-100">
              <div className="md:col-span-5 relative flex items-center">
                <span className="material-icons absolute left-3.5 text-slate-400 text-lg pointer-events-none">search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder="Filter by keyword (e.g., Samsung, Civic, Sofa)..."
                  className="w-full border border-slate-200 rounded-xl text-sm bg-slate-50 py-3 pl-10 pr-8 focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-slate-700 outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setCurrentPage(1); }}
                    aria-label="Clear search query"
                    className="absolute right-2.5 text-slate-400 hover:text-slate-700"
                  >
                    <span className="material-icons text-sm">close</span>
                  </button>
                )}
              </div>
              <div className="md:col-span-4">
                <LocationAutocomplete
                  value={locationSearch}
                  onChange={(val) => {
                    if (!val.trim() || isAllLocationsValue(val)) {
                      handleClearCityFilter();
                    } else {
                      setLocationSearch(val);
                      setLocationFilterActive(true);
                      setCurrentPage(1);
                    }
                  }}
                  onSelectLocation={(item) => handleSelectLocation(item)}
                  variant="filter"
                  placeholder="All Cities (Canada-Wide)"
                  syncWithLocalStorage={false}
                />
              </div>
              <div className="md:col-span-3 flex gap-2">
                <input
                  type="number"
                  placeholder="Min $"
                  value={minPrice}
                  onChange={(e) => { setMinPrice(e.target.value); setCurrentPage(1); }}
                  className="w-1/2 border border-slate-200 rounded-xl text-sm bg-slate-50 py-3 px-3 focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-slate-700 outline-none"
                />
                <input
                  type="number"
                  placeholder="Max $"
                  value={maxPrice}
                  onChange={(e) => { setMaxPrice(e.target.value); setCurrentPage(1); }}
                  className="w-1/2 border border-slate-200 rounded-xl text-sm bg-slate-50 py-3 px-3 focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-slate-700 outline-none"
                />
              </div>
            </div>
          </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {isLoading && <p className="text-center p-10 font-bold col-span-full">Loading listings...</p>}
              {!isLoading && filteredListings.length === 0 && (
                <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
                  <span className="material-icons text-4xl text-slate-300">search_off</span>
                  <p className="font-black text-slate-800 text-lg">
                    No matching listings found
                    {locationSearch.trim() && !isAllLocationsValue(locationSearch)
                      ? ` in ${locationSearch}`
                      : '.'}
                  </p>
                  {locationSearch.trim() && !isAllLocationsValue(locationSearch) && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-500">
                        Try searching across all cities in Canada to see every matching ad.
                      </p>
                      <button
                        type="button"
                        onClick={handleClearCityFilter}
                        className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-primary/20"
                      >
                        <span className="material-icons text-base">public</span>
                        Search All Cities (Canada-Wide)
                      </button>
                    </div>
                  )}
                </div>
              )}
              {paginatedListings.map((item) => (
              <Link href={getListingUrl(item)} 
                key={item.id} 
                className={`group flex flex-col bg-white rounded-2xl border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all ${
                  item.is_top_ad
                    ? 'border-amber-400/80 ring-2 ring-amber-400/20 bg-amber-50/10'
                    : item.is_featured 
                      ? 'border-primary/30 ring-1 ring-primary/10' 
                      : 'border-slate-200'
                }`}
              >
                <div className="w-full aspect-[4/3] flex-shrink-0 relative bg-slate-100 flex items-center justify-center overflow-hidden">
                  <img src={item.image || 'https://picsum.photos/seed/default/800/600'} alt={item.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {item.is_top_ad ? (
                    <div className="absolute top-3 left-3 bg-amber-500 text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-md flex items-center gap-1 shadow-sm uppercase tracking-wide">
                      <span className="material-icons text-xs">arrow_upward</span> TOP AD
                    </div>
                  ) : item.is_home_gallery ? (
                    <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-md flex items-center gap-1 shadow-sm uppercase tracking-wide">
                      <span className="material-icons text-xs">home</span> HOME PAGE
                    </div>
                  ) : item.is_featured ? (
                    <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm uppercase tracking-wide">
                      <span className="material-icons text-xs">star</span> FEATURED
                    </div>
                  ) : null}
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="text-base font-bold group-hover:text-primary transition-colors leading-tight line-clamp-2">{item.title}</h3>
                    </div>
                     <span className="text-xl font-black text-slate-900 mb-2 block">{formatPrice(item.price, item.price_type)}</span>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-2 py-1 bg-slate-100 rounded-md text-[10px] font-bold text-slate-500 uppercase tracking-wide truncate max-w-full">{item.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                    <div className="flex flex-col gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1 truncate"><span className="material-icons text-[12px]">location_on</span> {item.location}</span>
                      <span className="flex items-center gap-1"><span className="material-icons text-[12px]">schedule</span> {item.created_at ? new Date(item.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : (item.time || 'Recently')}</span>
                    </div>
                    <button className="material-icons text-slate-300 hover:text-red-500 transition-colors bg-slate-50 p-1.5 rounded-full hover:bg-red-50">favorite_border</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 pt-10 flex-wrap">
              {/* Prev */}
              <button
                onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); window.scrollTo(0, 0); }}
                disabled={currentPage === 1}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 font-bold transition-colors disabled:opacity-30"
              >
                <span className="material-icons text-sm">chevron_left</span>
              </button>

              {/* Page numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                // Always show first, last, current ±1, and use ellipsis elsewhere
                const show = page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
                const showEllipsisBefore = page === currentPage - 2 && page > 2;
                const showEllipsisAfter = page === currentPage + 2 && page < totalPages - 1;

                if (showEllipsisBefore || showEllipsisAfter) {
                  return <span key={page} className="w-10 h-10 flex items-center justify-center text-slate-300 font-bold">…</span>;
                }
                if (!show) return null;

                return (
                  <button
                    key={page}
                    onClick={() => { setCurrentPage(page); window.scrollTo(0, 0); }}
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold transition-colors ${
                      currentPage === page
                        ? 'bg-primary text-white shadow-md shadow-primary/30'
                        : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              {/* Next */}
              <button
                onClick={() => { setCurrentPage(p => Math.min(totalPages, p + 1)); window.scrollTo(0, 0); }}
                disabled={currentPage === totalPages}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 font-bold transition-colors disabled:opacity-30"
              >
                <span className="material-icons text-sm">chevron_right</span>
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
    </div>
  );
};

export default SearchResults;
