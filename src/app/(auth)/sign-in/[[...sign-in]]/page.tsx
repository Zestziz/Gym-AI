import { SignIn } from "@clerk/nextjs";
import AuthPageShell from "@/components/AuthPageShell";

const SignInPage = () => {
  return (
    <AuthPageShell mode="sign-in">
      <SignIn />
    </AuthPageShell>
  );
};
export default SignInPage;
