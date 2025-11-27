import {create} from "zustand"

// set is a function that must return the object 
const useStore = create((set)=>({
     count : 0,
     inc : ()=>{
         set((state)=>({count:state.count+1})) //set func always return the object so if i want set anything set({name:"hii"})
     },
     dec :()=>{
        set((state)=>({count:state.count - 1}))
     }
}))

export default useStore