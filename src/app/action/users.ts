"use server"

import { auth } from "@/shared/lib/auth";

export const signIn = async (email: string, password: string) => {
  try {
    await auth.api.signInEmail({
      body: {
        email,
        password
      }
    });  

    return {
      success: true,
      message: "Successfully signed in"
    }
  } catch (error) {
      const e = error as Error
      return {
      success: false,
      message:  e.message || "unknown error"
    }
  }
  
}

export const signUp = async (email: string, password: string, username: string) => {
		try {
			await auth.api.signUpEmail({
				body: {
					email,
					password,
					name: username,
				},
			});

			return {
				success: true,
				message: "Successfully signed up",
			};
		} catch (error) {
			const e = error as Error;
			return {
				success: false,
				message: e.message || "unknown error",
			};
		}
	}


  // email: "user@example.com",
  // password: "password123",