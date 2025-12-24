import { create } from 'zustand'

 export const useCount = create((set) => ({
  Counts: 0,
  increasePopulation: () => set((state) => ({ Counts: state.Counts + 1 })),
  removeAllCounts: () => set({ Counts: 0 }),
  updateCounts: (newCounts) => set({ Counts: newCounts }),
}))




// export const sum = ()=> {}
// export const sub = ()=> {}
// export const mul = ()=> {}


// import {sum,sub,mul} from '/'

// export f {sum , sub , mul}


// import fafaf from './'

// fafaf.sum 

// fafaf.sub 

// fafaf.mul