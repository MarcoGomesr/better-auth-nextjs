import { redirect } from "next/navigation";
import { LogoutButton } from "@/shared/components/logout";
import { authClient } from "@/shared/lib/auth-client"; // import the auth client

export default async function page() {
	const { data: session, error } = await authClient.getSession();

	if (!session || error) {
		return redirect("/login");
	}

	return (
		<>
			<div>Dashboard</div>
			<LogoutButton />
		</>
	);
}
