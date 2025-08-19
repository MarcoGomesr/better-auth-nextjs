"use client";

import { Loader2 } from "lucide-react";
import { redirect } from "next/navigation";
import { useState } from "react";
import { authClient } from "../lib/auth-client";
import { Button } from "./ui/button";

export function LogoutButton() {
	const [isLoading, setIsLoading] = useState(false);

	const handleLogout = async () => {
		setIsLoading(true);
		await authClient.signOut({
  fetchOptions: {
    onSuccess: () => {
      redirect("/login");
    },
  },
});
	
	};

	return (
		<Button
			variant="outline"
			className="w-full"
			onClick={handleLogout}
			disabled={isLoading}
		>
			{isLoading ? <Loader2 className="animate-spin" size={20} /> : "Logout"}
		</Button>
	);
}
