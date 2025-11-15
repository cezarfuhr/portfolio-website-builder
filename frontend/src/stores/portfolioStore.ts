import { create } from 'zustand';
import { Portfolio, Section } from '@types/index';
import api from '@services/api';

interface PortfolioState {
  portfolios: Portfolio[];
  currentPortfolio: Portfolio | null;
  loading: boolean;
  fetchPortfolios: () => Promise<void>;
  fetchPortfolioById: (id: string) => Promise<void>;
  createPortfolio: (data: Partial<Portfolio>) => Promise<Portfolio>;
  updatePortfolio: (id: string, data: Partial<Portfolio>) => Promise<void>;
  deletePortfolio: (id: string) => Promise<void>;
  publishPortfolio: (id: string) => Promise<void>;
  unpublishPortfolio: (id: string) => Promise<void>;
  updateSections: (id: string, sections: Section[]) => Promise<void>;
  setCurrentPortfolio: (portfolio: Portfolio | null) => void;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  portfolios: [],
  currentPortfolio: null,
  loading: false,

  fetchPortfolios: async () => {
    set({ loading: true });
    try {
      const response = await api.getPortfolios();
      set({ portfolios: response.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  fetchPortfolioById: async (id: string) => {
    set({ loading: true });
    try {
      const response = await api.getPortfolioById(id);
      set({ currentPortfolio: response.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  createPortfolio: async (data: Partial<Portfolio>) => {
    set({ loading: true });
    try {
      const response = await api.createPortfolio(data);
      const newPortfolio = response.data;

      set((state) => ({
        portfolios: [newPortfolio, ...state.portfolios],
        currentPortfolio: newPortfolio,
        loading: false,
      }));

      return newPortfolio;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  updatePortfolio: async (id: string, data: Partial<Portfolio>) => {
    set({ loading: true });
    try {
      const response = await api.updatePortfolio(id, data);
      const updatedPortfolio = response.data;

      set((state) => ({
        portfolios: state.portfolios.map((p) =>
          p._id === id ? updatedPortfolio : p
        ),
        currentPortfolio:
          state.currentPortfolio?._id === id
            ? updatedPortfolio
            : state.currentPortfolio,
        loading: false,
      }));
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  deletePortfolio: async (id: string) => {
    set({ loading: true });
    try {
      await api.deletePortfolio(id);

      set((state) => ({
        portfolios: state.portfolios.filter((p) => p._id !== id),
        currentPortfolio:
          state.currentPortfolio?._id === id ? null : state.currentPortfolio,
        loading: false,
      }));
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  publishPortfolio: async (id: string) => {
    try {
      const response = await api.publishPortfolio(id);
      const updatedPortfolio = response.data;

      set((state) => ({
        portfolios: state.portfolios.map((p) =>
          p._id === id ? updatedPortfolio : p
        ),
        currentPortfolio:
          state.currentPortfolio?._id === id
            ? updatedPortfolio
            : state.currentPortfolio,
      }));
    } catch (error) {
      throw error;
    }
  },

  unpublishPortfolio: async (id: string) => {
    try {
      const response = await api.unpublishPortfolio(id);
      const updatedPortfolio = response.data;

      set((state) => ({
        portfolios: state.portfolios.map((p) =>
          p._id === id ? updatedPortfolio : p
        ),
        currentPortfolio:
          state.currentPortfolio?._id === id
            ? updatedPortfolio
            : state.currentPortfolio,
      }));
    } catch (error) {
      throw error;
    }
  },

  updateSections: async (id: string, sections: Section[]) => {
    try {
      const response = await api.updateSections(id, sections);
      const updatedPortfolio = response.data;

      set((state) => ({
        portfolios: state.portfolios.map((p) =>
          p._id === id ? updatedPortfolio : p
        ),
        currentPortfolio:
          state.currentPortfolio?._id === id
            ? updatedPortfolio
            : state.currentPortfolio,
      }));
    } catch (error) {
      throw error;
    }
  },

  setCurrentPortfolio: (portfolio: Portfolio | null) => {
    set({ currentPortfolio: portfolio });
  },
}));
