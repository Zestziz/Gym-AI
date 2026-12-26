import { SignUp } from "@clerk/nextjs";
import AuthPageShell from "@/components/AuthPageShell";

const SignUpPage = () => {
  return (
    <AuthPageShell mode="sign-up">
      <SignUp />
    </AuthPageShell>
  );
};
export default SignUpPage;
