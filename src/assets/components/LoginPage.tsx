import { FormEvent, useState } from "react";

interface Props {
  onLogin: (u: string, p: string) => void;
}

const LoginPage = ({ onLogin }: Props) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // final safety trim
    const cleanUsername = username.trim();
    const cleanPassword = password.trim();

    onLogin(cleanUsername, cleanPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#204c86]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
        <h1 className="text-center text-xl font-semibold mb-6">
          DBS Telebirr Outgoing Report
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">User Name *</label>
            <input
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-green-600"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value.replace(/\s+/g, ""))
              }
              placeholder=""
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full border rounded px-3 py-2 pr-16 focus:outline-none focus:ring focus:ring-green-600"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value.replace(/\s+/g, ""))
                }
                placeholder=""
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 px-3 text-sm text-gray-600 hover:text-gray-900"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2 rounded"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
