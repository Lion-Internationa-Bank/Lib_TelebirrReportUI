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
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#040707' }}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold" style={{ color: '#040707' }}>anbesa bank</h1>
          <p className="text-sm" style={{ color: '#f0cd6e' }}>  LET'S GO FOR IT</p>
        </div>

        <h2 className="text-center text-xl font-semibold mb-6" style={{ color: '#040707' }}>
          Outgoing Report
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1" style={{ color: '#040707' }}>User Name *</label>
            <input
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
              style={{ borderColor: '#f0cd6e', focusRing: '#f0cd6e' }}
              value={username}
              onChange={(e) =>
                setUsername(e.target.value.replace(/\s+/g, ""))
              }
              placeholder=""
            />
          </div>

          <div>
            <label className="block text-sm mb-1" style={{ color: '#040707' }}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full border rounded px-3 py-2 pr-16 focus:outline-none focus:ring"
                style={{ borderColor: '#f0cd6e', focusRing: '#f0cd6e' }}
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value.replace(/\s+/g, ""))
                }
                placeholder=""
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 px-3 text-sm hover:text-gray-900"
                style={{ color: '#040707' }}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full text-white font-semibold py-2 rounded hover:opacity-90"
            style={{ backgroundColor: '#040707' }}
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;