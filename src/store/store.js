import { configureStore } from '@reduxjs/toolkit'
import popupReducer from './features/popup.slice.js'
import employeeReducer from './features/employee.slice.js'
export const store = configureStore({
  reducer: {
    popup: popupReducer,
    employee: employeeReducer
  },
})