import {createSlice} from '@reduxjs/toolkit'
import { deleteEmployees, getEmployees, postEmployees, updateEmployee } from './employee.thunk';

const initialState = {
    employees: [],
    loading: false,
    error: null,
}

const employeeSlice= createSlice({
    name:'employee',
    initialState,
    reducers:{},
    extraReducers: (builder)=>{
        builder.addCase(getEmployees.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        builder.addCase(getEmployees.fulfilled, (state,action)=>{
            state.employees=action.payload;
            state.loading=false
        })
        builder.addCase(getEmployees.rejected, (state,action)=>{
            state.loading=false;
            state.error=action.payload
        })
        builder.addCase(postEmployees.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        builder.addCase(postEmployees.fulfilled, (state,action)=>{
            state.loading=false
        })
        builder.addCase(postEmployees.rejected, (state,action)=>{
            state.loading=false;
            state.error=action.payload
        })
        builder.addCase(deleteEmployees.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        builder.addCase(deleteEmployees.fulfilled, (state,action)=>{
            state.loading=false
        })
        builder.addCase(deleteEmployees.rejected, (state,action)=>{
            state.loading=false;
            state.error=action.payload
        })
        builder.addCase(updateEmployee.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        builder.addCase(updateEmployee.fulfilled, (state,action)=>{
            state.loading=false
        })
        builder.addCase(updateEmployee.rejected, (state,action)=>{
            state.loading=false;
            state.error=action.payload
        })
    }
})

employeeSlice.actions;
export default employeeSlice.reducer;