import React from "react";
import { SignIn } from "@clerk/clerk-react";

const LoginScreen = () => {
	return (
		<div className="h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
			<SignIn
				path="/sign-in"
				routing="path"
				signUpUrl="/sign-up"
				forceRedirectUrl="/"
			/>
		</div>
	);
};

export default LoginScreen;
