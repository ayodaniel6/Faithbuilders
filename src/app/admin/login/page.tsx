import { LoginForm } from "./login-form";

export default async function Login({
  searchParams,
}: PageProps<"/admin/login">) {
  const { denied } = await searchParams;
  return (
    <>
      <h1>Sign in</h1>
      {denied && (
        <p className="error" role="alert">
          That account is not an admin of this site.
        </p>
      )}
      <LoginForm />
    </>
  );
}
