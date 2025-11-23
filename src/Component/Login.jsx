const Login = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-[#FCFAFA] h-screen gap-10">
      <h1 className="text-[30px] font-semibold text-[#4F4F4F] text-center">
        Welcome, Log into your account
      </h1>
      <form className="flex flex-col gap-4 bg-white w-[400px] items-center justify-center p-10 rounded shadow">
        <div className="flex flex-col w-full">
          <input
            type="email"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4 w-full"
            placeholder="Enter name of school"
            required
          />
        </div>
        <div className="flex flex-col w-full">
          <input
            type="password"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4 w-full"
            placeholder="Enter Password"
            required
          />
        </div>
        <button
          type="submit"
          className="btn bg-[#2F80ED] text-white font-semibold text-[16px] rounded-[8px] w-full h-[50px] mt-6"
        >
          Login
        </button>
        <p className="text-[#667085] mt-3 text-center">
          Don't have an account?{" "}
          <a href="/" className="text-[#2F80ED] font-medium hover:underline">
            SignUp
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
