import { create } from 'zustand';
import axios from 'axios';
import { axiosInstance } from '../utils/axios';
import toast from 'react-hot-toast';


export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  signup: async (signupData) => {
    try {
      set({ isLoading: true, error: null })

      const response = await toast.promise(
      axiosInstance.post(`/auth/signup`, signupData),
      {
        loading:"Creating account........",
        success: "Otp sent successfully !",
        error: (error)=>error.response.data.message ||"signUp Fialed"
       });
  
      set({ user: response.data.user})

      
       console.log(response.data);
       
      return response.data.success;
      
    } catch (error) {

      set({ 
        error: error.response?.data?.message || error.message || "SignUp Failed",
       })
      
    } finally {
      set({ isLoading: false })
    }
  },

    signupVerification: async (otp) => {
    try {
      set({ isLoading: true, error: null })
         
      const email=get().user.email;
      const response = await toast.promise(
        axiosInstance.post( `/auth/signup/verification`, 
        {
            email,
            otp
        }),
        {
          loading: "Verifying OTP.......",
          success:"Account verified successfully !",
          error:(error)=>error.response.data.message||"Verification failed",
        }
      ) ;
      set({
        user: response.data.user,
        isAuthenticated:true,
       });
      return response.data.success;
    } catch (error) {
         set({
        error: error.response?.data?.message ||error.message ||"Verification Failed",
    });
      
    } finally {
      set({ isLoading: false })
    }
  },

   
   login: async (loginData) => {
    try {
      set({ isLoading: true, error: null })

      const response = await toast.promise(
        axiosInstance.post(`/auth/login`, loginData),
        {
          loading:"Logging in ..........",
          success:"Login successfully !....",
          error:(error)=>error.response?.data?.message||"Login Failed"
        }
      );
  
      set({ 
        user: response.data.user,
         isAuthenticated:true,
    });
      
      return response.data.success;
    } catch (error) {

      set({
        error: error.response?.data?.message ||  error.message ||"Login Failed",
       })
      
    } finally {
      set({ isLoading: false })
    }
  },
  
}))
