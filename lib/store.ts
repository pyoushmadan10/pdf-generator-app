import { create } from 'zustand';
import { FormData } from './types';

interface FormState {
  data: FormData;
  setData: (data: FormData) => void;
}

export const useFormStore = create<FormState>((set) => ({
  data: {
    name: '',
    email: '',
    phone: '',
    position: '',
    description: '',
  },
  setData: (data) => set({ data }),
}));